import { markRaw, SetupContext } from "vue";
import { Arr, Locale, Mix, Obj, Run } from "@kizmann/pico-js";
import { ProtoController } from "../../../root/index.ts";
import { NDragHandler } from "../drag/NDragHandler.ts";
import { NDragReciever } from "../drag/NDragReciever.ts";
import { NDragHelper } from "../helper/NDragHelper.ts";
import { NConfirmHandler } from "../../../signal/js/confirm/NConfirmHandler.ts";
import { NDragsortView } from "./NDragsortView.ts";
import { NDragsortData } from "./NDragsortData.ts";

export class NDragsortController extends ProtoController
{
    /**
     * @type {NDragsortController}
     */
    declare scope : NDragsortController;

    /**
     * @type {NDragsortData}
     */
    declare data : NDragsortData;

    /**
     * @type {NDragsortView}
     */
    declare view : NDragsortView;

    /**
     * @type {NDragReciever}
     */
    drag : NDragReciever;

    /**
     * @type {Function}
     */
    outside : Function = null;

    constructor(props : any, context : SetupContext)
    {
        super(props, context);

        [this.view, this.data] = [
            new NDragsortView(this),
            new NDragsortData(this),
        ];

        this.setup();
    }

    setup()
    {
        super.setup();

        this.makeUID();

        this.cloneProp('collapse');

        this
            .makeRef('el')
            .makeData('dragged')
            .makeData('preview');

        this.makeData('virtuals', ...[
            this.buildVirtuals(this.data.items)
        ]);

        this.watchProp('items', () => {
            this.set('virtuals', this.buildVirtuals(this.data.items));
        });

        return this;
    }

    onMounted()
    {
        let config : any = {
            grid: false,
        };

        config.dragmove = (...args : any[]) => {
            // @ts-ignore
            return this.onDragmove(...args);
        };

        config.dragdrop = (...args : any[]) => {
            // @ts-ignore
            return this.onDragdrop(...args);
        };

        config.dragend = (...args : any[]) => {
            // @ts-ignore
            return this.onDragend(...args);
        };

        this.drag = NDragHandler.append(this.uid, config);
    }

    onUnmounted()
    {
        this.unbindOutside();

        NDragHandler.remove(this.uid);
    }

    getSource() : any
    {
        const { data } = this;

        if ( data.preview == null ) {
            return data;
        }

        return data.preview;
    }

    buildVirtuals(items : any[]) : any[]
    {
        const { uniqueProp } = this.data;

        return Arr.each(items, (item : any, index : number) => {
            return { uid: item[uniqueProp], index, route: ['items', index] };
        });
    }

    getVirtuals() : any[]
    {
        return this.getSource().virtuals;
    }

    getItem(value : any, fallback : any = null)
    {
        return Obj.get(...[
            this.getSource(), value.route, fallback
        ]);
    }

    nodeAllowDrag(value : any) : boolean
    {
        let allowDrag : any = this.data.allowDrag;

        if ( Mix.isFunc(allowDrag) ) {
            allowDrag = allowDrag({ value, item: this.getItem(value) });
        }

        return !! allowDrag;
    }

    nodeAllowDrop(target : any, mode : string, config : any) : boolean
    {
        let allowDrop : any = this.data.allowDrop;

        if ( ! Mix.isFunc(allowDrop) ) {
            return !! allowDrop;
        }

        const rainbow = Arr.each(config.items, (node : any) => {
            return !! allowDrop(node, target, mode);
        });

        return ! Arr.has(rainbow, false);
    }

    onCollapseclick(e : any, value : any)
    {
        this.update('collapse', ...[
            Arr.toggle(Arr.clone(this.data.collapse), value.uid)
        ]);
    }

    onDeleteclick(e : any, value : any)
    {
        const { data } = this;

        if ( ! data.confirmDelete ) {
            return this.removeItem(value.uid);
        }

        const options = {
            text: data.deleteText, confirmText: Locale.trans('Delete'),
        };

        NConfirmHandler.make(options, 'danger').then(() => {
            this.removeItem(value.uid);
        }, () => null);
    }

    // The list can change while a confirm is open, so the row is looked up by
    // its id when it is removed, not by the index it had when it was clicked.
    removeItem(uid : any)
    {
        const { data } = this;

        const item = Arr.find(data.items, {
            [data.uniqueProp]: uid
        });

        if ( item == null ) {
            return;
        }

        const items = Arr.filter(data.items, (node : any) => {
            return node[data.uniqueProp] !== uid;
        });

        if ( Arr.has(data.collapse, uid) ) {
            this.update('collapse', Arr.filter(data.collapse, (id : any) => id !== uid));
        }

        this.emit('update:items', items);
        this.emit('delete', uid, item);
    }

    nodeDragstart(e : any, value : any)
    {
        const { data } = this;

        const items = [
            { value, item: Obj.get(data, value.route) }
        ];

        this.set('dragged', value.uid);

        this.bindOutside();

        this.drag.dragstart(e, {
            uid: this.uid, items, group: [this.uid]
        });
    }

    // A release outside the list keeps the last preview. NDragHandler makes the
    // whole document a drop target while dragging, so such a release still fires
    // a drop there, while Esc fires none and falls through to the reset below.
    bindOutside()
    {
        this.unbindOutside();

        this.outside = (e : any) => {

            if ( e.target?.closest?.(`[dropzone="${this.uid}"]`) ) {
                return;
            }

            this.commit();
        };

        document.addEventListener('drop', this.outside as any);
    }

    unbindOutside()
    {
        if ( this.outside == null ) {
            return;
        }

        document.removeEventListener('drop', this.outside as any);

        this.outside = null;
    }

    // NDragHandler applies a drop a tick after the native drop, so it can land
    // after this dragend; the delayed reset leaves a committed drop alone and
    // undoes the preview of a drag that was cancelled.
    nodeDragend()
    {
        Run.delay(() => this.reset(), 50);
    }

    reset()
    {
        this.unbindOutside();

        this.set('dragged', null);
        this.set('preview', null);
    }

    commit()
    {
        const { preview, dragged } = this.data;

        if ( preview == null ) {
            return this.reset();
        }

        this.emit('update:items', preview.items);

        this.emit('move', dragged, {
            mode: preview.mode, target: preview.target,
        });

        this.reset();
    }

    onDragmove(e : any, result : any, config : any, els : any)
    {
        const { data } = this;

        if ( config.uid !== this.uid ) {
            return { ...result, mode: 'deny' };
        }

        if ( result.uids.item == null ) {
            return this.nodeDragmove(e, { ...result, mode: 'append' }, config);
        }

        const target = Arr.find(this.getVirtuals(), {
            uid: result.uids.item
        });

        if ( target == null ) {
            return result;
        }

        if ( target.uid === config.items[0].value.uid ) {
            return { ...result, mode: data.preview ? 'sort' : 'self' };
        }

        let mode = this.drag.getMode(...[
            e, els.item, 0.5
        ]);

        if ( mode === 'inside' ) {
            mode = 'after';
        }

        return this.nodeDragmove(e, { ...result, mode }, config);
    }

    nodeDragmove(e : any, result : any, config : any)
    {
        const { data } = this;

        const key = `${result.mode}:${result.uids.item}`;

        if ( data.preview?.key === key ) {
            return { ...result, mode: 'sort' };
        }

        let target = null;

        if ( result.uids.item != null ) {
            target = Arr.find(data.virtuals, { uid: result.uids.item });
        }

        if ( target != null ) {
            target = { value: target, item: Obj.get(data, target.route) };
        }

        if ( ! this.nodeAllowDrop(target, result.mode, config) ) {
            return { ...result, mode: 'deny' };
        }

        this.set('preview', this.buildPreview(key, result, config));

        return { ...result, mode: 'sort' };
    }

    // The preview is built from the untouched items every time, so the drag
    // helper always works with the routes of data.virtuals it reads. The helper
    // only inserts here: its own unlink and remove walk child lists, so the old
    // slot is emptied before and dropped after, and the helper sees a foreign
    // uid that keeps it from doing either.
    buildPreview(key : string, result : any, config : any) : any
    {
        const { data } = this;

        const clone = {
            items: Arr.clone(data.items),
        };

        const drag = {
            ...config, uid: null, items: Arr.clone(config.items),
        };

        const index = config.items[0].value.index;

        clone.items[index] = null;

        const helpers = {
            append: 'appendNodes', before: 'beforeNodes', after: 'afterNodes',
        };

        const items = Arr.filter(NDragHelper[helpers[result.mode]](...[
            this, clone, result, drag
        ]).items, (item : any) => {
            return item !== null;
        });

        const virtuals = this.buildVirtuals(items);

        return markRaw({
            key, mode: result.mode, target: result.uids.item, items, virtuals,
        });
    }

    onDragdrop(e : any, result : any, config : any)
    {
        this.commit();

        return result;
    }

    onDragend(e : any, result : any, config : any)
    {
        return result;
    }

}

export default NDragsortController;