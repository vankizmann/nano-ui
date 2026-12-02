import { PropType, defineComponent } from "vue";
import { Props } from "../../../root/index.ts";
import { NStepsItemController } from "./NStepsItemController.ts";

export const NStepsItemProps = {

    /**
     * @type {PropType<number|string>}
     */
    sort: {
        type: [Number, String], default: null
    },

    /**
     * @type {PropType<string>}
     */
    name: {
        type: [String], default: 'default'
    },

    /**
     * @type {PropType<string>}
     */
    label: {
        type: [String], default: null
    },

    /**
     * @type {PropType<string>}
     */
    description: {
        type: [String], default: null
    },

    /**
     * @type {PropType<string>}
     */
    icon: {
        type: [String], default: null
    },

    /**
     * @type {PropType<Function>}
     */
    beforeOpen: {
        type: [Function], default: null
    },

    /**
     * @type {PropType<Function>}
     */
    beforeClose: {
        type: [Function], default: null
    },

};

export default defineComponent({

    /**
     * @type {string}
     */
    name: 'NStepsItem',

    /**
     * @type {typeof NStepsItemProps}
     */
    props: NStepsItemProps,

    /**
     * @type {string[]}
     */
    emits: [
        //
    ],

    setup(props, context)
    {
        let ncx = new NStepsItemController(props, context);

        ncx.dispose(() => {
            ncx = null;
        });

        return ncx.render();
    }

});