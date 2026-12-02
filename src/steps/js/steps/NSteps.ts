import { PropType, defineComponent } from "vue";
import { Locale } from "@kizmann/pico-js";
import { Props } from "../../../root/index.ts";
import { NStepsController } from "./NStepsController.ts";

export const NStepsLayout = [
    'prev', 'spacer', 'next'
];

export const NStepsProps = {

    ...Props.Load,
    ...Props.Size,
    ...Props.Type,

    /**
     * @type {PropType<string>}
     */
    modelValue: {
        type: [String], default: 'default'
    },

    /**
     * @type {PropType<boolean>}
     */
    allowJump: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<boolean>}
     */
    renderNavigation: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<string[]>}
     */
    layout: {
        type: [Array], default: () => NStepsLayout
    },

    /**
     * @type {PropType<boolean>}
     */
    renderComplete: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<string>}
     */
    completeLabel: {
        type: [String], default: () => Locale.trans('Complete')
    },

    /**
     * @type {PropType<string>}
     */
    completeType: {
        type: [String], default: null
    },

    /**
     * @type {PropType<string>}
     */
    prevText: {
        type: [String], default: () => Locale.trans('Back')
    },

    /**
     * @type {PropType<string>}
     */
    nextText: {
        type: [String], default: () => Locale.trans('Next')
    },

};

export default defineComponent({

    /**
     * @type {string}
     */
    name: 'NSteps',

    /**
     * @type {typeof NStepsProps}
     */
    props: NStepsProps,

    /**
     * @type {string[]}
     */
    emits: [
        'update:modelValue',
        'complete',
    ],

    setup(props, context)
    {
        let ncx = new NStepsController(props, context);

        ncx.pass({
            goto: 'superGoto',
            next: 'superNext',
            prev: 'superPrev',
            complete: 'superComplete',
        });

        ncx.dispose(() => {
            ncx = null;
        });

        return ncx.render();
    }

});