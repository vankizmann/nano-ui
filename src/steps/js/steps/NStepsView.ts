import { h } from "vue";
import { Arr, Str } from "@kizmann/pico-js";
import { ProtoView } from "../../../root/index.ts";
import { NStepsController } from "./NStepsController.ts";

export class NStepsView extends ProtoView
{
    /**
     * @type {NStepsController}
     */
    declare scope : NStepsController;

    /**
     * @type {string}
     */
    bem : string = 'n-steps';

    default() : any
    {
        const { scope, data } = this.scope;

        const props : any = {
            ref: scope.ref('el'),
            class: data.classList,
        };

        return h('div', props, [
            this.header(), this.body(), this.navigation()
        ]);
    }

    header() : any
    {
        const { scope, data } = this.scope;

        const active = scope.getIndex();

        const items = Arr.each(data.sorted, (item : any, index : number) => {
            return item.view.header(scope, index, active);
        });

        return this.div('header', items);
    }

    body() : any
    {
        return this.div('body', [
            this.slot('default')
        ]);
    }

    resolve(key : string) : any
    {
        const func = Str.sc(`slot_${key}`);

        if ( this[func] ) {
            return this[func]();
        }

        return this.slot_custom(key);
    }

    navigation() : any
    {
        const { data } = this.scope;

        if ( ! data.renderNavigation ) {
            return null;
        }

        const slots = Arr.each(data.layout, (key : string) => {
            return this.resolve(key);
        });

        return this.div('navigation', slots);
    }

    slot_spacer() : any
    {
        return this.div('spacer', null);
    }

    slot_custom(key : string) : any
    {
        const { scope, context, data } = this.scope;

        if ( ! context.slots[key] ) {
            return null;
        }

        return this.div(key, [
            this.slot(key, { scope, data })
        ]);
    }

    slot_prev() : any
    {
        const { scope, data } = this.scope;

        const props : any = {
            size: data.size, type: data.type, glass: true, disabled: scope.isFirst(),
        };

        props.onClick = () => {
            scope.superPrev();
        };

        return this.comp('n-button', props, () => [
            data.prevText
        ]);
    }

    slot_next() : any
    {
        const { scope, data } = this.scope;

        if ( data.renderComplete && scope.isLast() ) {
            return this.slot_complete();
        }

        const props : any = {
            size: data.size, type: data.type, load: data.pending, disabled: scope.isLast(),
        };

        props.onClick = () => {
            scope.superNext();
        };

        return this.comp('n-button', props, () => [
            data.nextText
        ]);
    }

    slot_complete() : any
    {
        const { scope, data } = this.scope;

        const props : any = {
            size: data.size, type: data.completeType ?? data.type, load: data.pending,
        };

        props.onClick = () => {
            scope.superComplete();
        };

        return this.comp('n-button', props, () => [
            data.completeLabel
        ]);
    }

}

export default NStepsView;