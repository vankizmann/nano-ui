import { provide, SetupContext } from "vue";
import { Arr, Mix } from "@kizmann/pico-js";
import { GroupController } from "../../../root/index.ts";
import { NStepsView } from "./NStepsView.ts";
import { NStepsData } from "./NStepsData.ts";

export class NStepsController extends GroupController
{
    /**
     * @type {NStepsController}
     */
    declare scope : NStepsController;

    /**
     * @type {NStepsData}
     */
    declare data : NStepsData;

    /**
     * @type {NStepsView}
     */
    declare view : NStepsView;

    constructor(props : any, context : SetupContext)
    {
        super(props, context);

        [this.view, this.data] = [
            new NStepsView(this),
            new NStepsData(this),
        ];

        this.setup();
    }

    setup()
    {
        super.setup();

        this.cloneProp('modelValue');

        this
            .makeRef('el')
            .makeData('sorted', [])
            .makeData('value')
            .makeData('pending', false);

        this.watchData('modelValue', () => {
            this.updateSteps();
        });

        this.watchChilds(() => {
            this.updateSteps();
        });

        provide('NSteps', this.instance);

        return this;
    }

    updateSteps()
    {
        const sorted = Arr.sort(...[
            this.childs, 'data.sort'
        ]);

        const names = Arr.extract(...[
            sorted, 'data.name'
        ]);

        let value = this.data.model;

        if ( ! Arr.has(names, value) ) {
            value = Arr.first(names);
        }

        this.set('value', value);
        this.set('sorted', sorted);
    }

    getIndex(name : string = null) : number
    {
        return Arr.findIndex(this.data.sorted, (step : any) => {
            return step.data.name === (name ?? this.data.value);
        });
    }

    getStep(index : number) : any
    {
        return Arr.get(this.data.sorted, index);
    }

    findStep(direction : number) : any
    {
        return this.getStep(this.getIndex() + direction);
    }

    isFirst() : boolean
    {
        return this.findStep(-1) == null;
    }

    isLast() : boolean
    {
        return this.findStep(1) == null;
    }

    superNext() : Promise<boolean>
    {
        return this.superGoto(this.findStep(1)?.data.name);
    }

    superPrev() : Promise<boolean>
    {
        return this.superGoto(this.findStep(-1)?.data.name);
    }

    // A guard blocks only with false or a rejection, so a guard that returns
    // nothing lets the step change. Going back skips beforeClose, as leaving a
    // step backwards needs no validation; v-model changes skip the guards too.
    async superGoto(name : string) : Promise<boolean>
    {
        const { data } = this;

        if ( data.pending || Mix.isEmpty(name) ) {
            return false;
        }

        const [from, to] = [
            this.getStep(this.getIndex()), this.getStep(this.getIndex(name)),
        ];

        if ( to == null ) {
            return false;
        }

        if ( from === to ) {
            return true;
        }

        const direction = this.getIndex(name) > this.getIndex() ? 'next' : 'prev';

        const ctx = {
            from: from?.data.name, to: name, direction,
        };

        const guards = [
            to.data.beforeOpen,
        ];

        if ( direction === 'next' ) {
            guards.unshift(from?.data.beforeClose);
        }

        const passed = await this.runGuards(guards, ctx);

        if ( passed ) {
            this.update('modelValue', name);
        }

        return passed;
    }

    // Completing counts as leaving the last step forward, so its beforeClose
    // gets the same chance to validate as on any other step.
    async superComplete() : Promise<boolean>
    {
        const { data } = this;

        if ( data.pending ) {
            return false;
        }

        const from = this.getStep(this.getIndex());

        const ctx = {
            from: from?.data.name, to: null, direction: 'complete',
        };

        const passed = await this.runGuards([from?.data.beforeClose], ctx);

        if ( passed ) {
            this.emit('complete', data.value);
        }

        return passed;
    }

    async runGuards(guards : any[], ctx : any) : Promise<boolean>
    {
        this.set('pending', true);

        let passed = true;

        for ( const guard of guards ) {

            if ( ! Mix.isFunc(guard) ) {
                continue;
            }

            try {
                passed = await guard(ctx) !== false;
            } catch ( e ) {
                passed = false;
            }

            if ( ! passed ) {
                break;
            }
        }

        this.set('pending', false);

        return passed;
    }

}

export default NStepsController;