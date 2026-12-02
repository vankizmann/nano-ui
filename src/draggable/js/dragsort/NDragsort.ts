import { PropType, defineComponent } from "vue";
import { Locale } from "@kizmann/pico-js";
import { Props } from "../../../root/index.ts";
import { NDragsortController } from "./NDragsortController.ts";

export const NDragsortProps = {

    ...Props.Size,
    ...Props.Type,
    ...Props.EmptyText,
    ...Props.EmptyPropsStacked,

    /**
     * @type {PropType<any[]>}
     */
    items: {
        type: [Array], default: () => []
    },

    /**
     * @type {PropType<any[]>}
     */
    collapse: {
        type: [Array], default: () => []
    },

    /**
     * @type {PropType<boolean>}
     */
    renderCollapse: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<boolean>}
     */
    renderDelete: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<boolean>}
     */
    confirmDelete: {
        type: [Boolean], default: false
    },

    /**
     * @type {PropType<string>}
     */
    deleteText: {
        type: [String], default: () => Locale.trans('Delete this item?')
    },

    /**
     * @type {PropType<boolean|Function>}
     */
    allowDrag: {
        type: [Boolean, Function], default: true
    },

    /**
     * @type {PropType<boolean|Function>}
     */
    allowDrop: {
        type: [Boolean, Function], default: true
    },

    /**
     * @type {PropType<string>}
     */
    uniqueProp: {
        type: [String], default: 'id'
    },

};

export default defineComponent({

    /**
     * @type {string}
     */
    name: 'NDragsort',

    /**
     * @type {typeof NDragsortProps}
     */
    props: NDragsortProps,

    /**
     * @type {string[]}
     */
    emits: [
        'update:items',
        'update:collapse',
        'move',
        'delete',
    ],

    setup(props, context)
    {
        let ncx = new NDragsortController(props, context);

        ncx.dispose(() => {
            ncx = null;
        });

        return ncx.render();
    }

});