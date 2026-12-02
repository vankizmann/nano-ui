import { h, Comment, Fragment } from "vue";
import { Arr } from "@kizmann/pico-js";
import { ProtoView, Styler } from "../../../root/index.ts";
import { NDragsortController } from "./NDragsortController.ts";

export class NDragsortView extends ProtoView
{
    /**
     * @type {NDragsortController}
     */
    declare scope : NDragsortController;

    /**
     * @type {string}
     */
    bem : string = 'n-dragsort';

    /**
     * @type {string}
     */
    iem : string = 'n-dragsort-item';

    default() : any
    {
        const { scope, data } = this.scope;

        const props : any = {
            ref: scope.ref('el'),
            class: data.classList,
            dropzone: scope.uid,
            overflowX: false,
        };

        props.onDragend = () => {
            scope.nodeDragend();
        };

        return this.comp('n-scrollbar', props, () => [
            scope.getVirtuals().length ? this.list() : this.empty()
        ]);
    }

    list() : any
    {
        const { scope } = this.scope;

        const items = Arr.each(scope.getVirtuals(), (value : any) => {
            return this.node(value);
        });

        return h('div', { class: `${this.bem}__list` }, items);
    }

    node(value : any) : any
    {
        const { scope, data } = this.scope;

        const props : any = {
            key: value.uid, class: [this.iem], dropitem: value.uid,
        };

        const allowDrag = scope.nodeAllowDrag(value);

        if ( data.dragged === value.uid ) {
            props.class.push('n-dragging');
        }

        const content = this.contentNodes(value);

        const open = content != null && Arr.has(data.collapse, value.uid);

        if ( open ) {
            props.class.push('n-open');
        }

        props.onDragstart = (e : any) => {
            scope.nodeDragstart(e, value);
        };

        return h('div', props, [
            this.node_handle(value, allowDrag),
            this.node_element(value, content),
            this.node_delete(value),
            this.node_collapse(value, content),
            this.node_content(content, open),
        ]);
    }

    node_handle(value : any, allowDrag : boolean) : any
    {
        const props : any = {
            class: `${this.iem}__handle`, draggable: allowDrag,
        };

        return h('div', props, [
            h('div', { class: `${this.iem}__grip` }, [
                h('i', { class: Styler.icon('handle') })
            ])
        ]);
    }

    // A row has content when its content slot renders more than comments, so
    // a v-if inside the slot decides per row whether the toggle is shown.
    contentNodes(value : any) : any
    {
        const { scope, data } = this.scope;

        if ( ! data.renderCollapse ) {
            return null;
        }

        const nodes = this.slot('content', {
            value, item: scope.getItem(value),
        });

        const filled = (list : any) : boolean => {
            return Arr.has(Arr.each(list ?? [], (node : any) => {
                return node.type === Fragment ? filled(node.children) : node.type !== Comment;
            }), true);
        };

        return filled(nodes) ? nodes : null;
    }

    node_collapse(value : any, content : any) : any
    {
        const { scope, data } = this.scope;

        if ( ! data.renderCollapse ) {
            return null;
        }

        const parent = {
            class: `${this.iem}__collapse`,
        };

        if ( content == null ) {
            return h('div', parent);
        }

        const props : any = {
            class: `${this.iem}__angle`,
        };

        props.onClick = (e : any) => {
            scope.onCollapseclick(e, value);
        };

        return h('div', parent, [
            h('div', props, [
                h('i', { class: Styler.icon('angle-down') })
            ])
        ]);
    }

    node_delete(value : any) : any
    {
        const { scope, data } = this.scope;

        if ( ! data.renderDelete ) {
            return null;
        }

        const props : any = {
            class: `${this.iem}__trash`,
        };

        props.onClick = (e : any) => {
            scope.onDeleteclick(e, value);
        };

        return h('div', { class: `${this.iem}__delete` }, [
            h('div', props, [
                h('i', { class: 'fa fa-trash-can' })
            ])
        ]);
    }

    node_content(content : any, open : boolean) : any
    {
        if ( ! open ) {
            return null;
        }

        const props = {
            class: `${this.iem}__content`,
        };

        return h('div', props, content);
    }

    node_element(value : any, content : any) : any
    {
        const { scope } = this.scope;

        const props : any = {
            class: `${this.iem}__element`,
        };

        if ( content != null ) {
            props.onDblclick = (e : any) => {
                scope.onCollapseclick(e, value);
            };
        }

        const item = scope.getItem(value);

        return h('div', props, [
            this.slot('default', { value, item })
        ]);
    }

}

export default NDragsortView;