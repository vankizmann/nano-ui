import { h } from "vue";
import { Mix } from "@kizmann/pico-js";
import { ProtoView, Styler } from "../../../root/index.ts";
import { NStepsItemController } from "./NStepsItemController.ts";
import NStepsController from "../steps/NStepsController.ts";

export class NStepsItemView extends ProtoView
{
    /**
     * @type {NStepsItemController}
     */
    declare scope : NStepsItemController;

    /**
     * @type {string}
     */
    bem : string = 'n-steps-item';

    default() : any
    {
        const { scope, data } = this.scope;

        if ( ! scope.isVisible() ) {
            return null;
        }

        const props : any = {
            class: data.classList,
        };

        return h('div', props, [
            this.slot('default')
        ]);
    }

    header(steps : NStepsController, index : number, active : number) : any
    {
        const { data } = this.scope;

        let state = 'pending';

        if ( index < active ) {
            state = 'done';
        }

        if ( index === active ) {
            state = 'active';
        }

        const props : any = {
            class: data.classPart('header', [`n-${state}`]),
        };

        if ( steps.data.allowJump ) {
            props.onClick = () => {
                steps.superGoto(data.name);
            };
        }

        const slot = this.slot('header', {
            index, state, label: data.label, description: data.description,
        });

        return this.div(props, [
            ...(slot ?? [this.header_marker(index, state), this.header_text()]),
            this.div('line'),
        ]);
    }

    header_marker(index : number, state : string) : any
    {
        const { data } = this.scope;

        let content : any = h('span', null, index + 1);

        if ( ! Mix.isEmpty(data.icon) ) {
            content = h('i', { class: data.icon });
        }

        if ( state === 'done' ) {
            content = h('i', { class: Styler.icon('check') });
        }

        return this.div('marker', [
            content
        ]);
    }

    header_text() : any
    {
        const { data } = this.scope;

        const description = Mix.isEmpty(data.description) ? null : this.div('description', [
            h('span', null, data.description)
        ]);

        return this.div('text', [
            this.div('label', [h('span', null, data.label)]), description,
        ]);
    }

}

export default NStepsItemView;