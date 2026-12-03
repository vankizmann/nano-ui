import { ProtoData } from "../../../root/index.ts";
import NDragsortController from "./NDragsortController.ts";

export class NDragsortData extends ProtoData
{
    /**
     * @type {NDragsortController}
     */
    declare scope : NDragsortController;

    get classList() : string[]
    {
        let classList = [];

        if ( this.dragged != null ) {
            classList.push('n-sorting');
        }

        return this.classRoot(classList);
    }

    get items() : any[]
    {
        return this.scope.get('items');
    }

    get virtuals() : any[]
    {
        return this.scope.get('virtuals');
    }

    get preview() : any
    {
        return this.scope.get('preview');
    }

    get dragged() : string
    {
        return this.scope.get('dragged');
    }

    get collapse() : any[]
    {
        return this.scope.get('collapse');
    }

    get renderCollapse() : boolean
    {
        return this.scope.get('renderCollapse');
    }

    get renderDelete() : boolean
    {
        return this.scope.get('renderDelete');
    }

    get confirmDelete() : boolean
    {
        return this.scope.get('confirmDelete');
    }

    get deleteText() : string
    {
        return this.scope.get('deleteText');
    }

    get allowDrag() : boolean | Function
    {
        return this.scope.get('allowDrag');
    }

    get allowDrop() : boolean | Function
    {
        return this.scope.get('allowDrop');
    }

    get uniqueProp() : string
    {
        return this.scope.get('uniqueProp');
    }

    get insertNode() : boolean
    {
        return true;
    }

    get removeNode() : boolean
    {
        return false;
    }

}

export default NDragsortData;