import { ProtoData } from "../../../root/index.ts";
import NStepsController from "./NStepsController.ts";
import NStepsItemController from "../steps-item/NStepsItemController.ts";

export class NStepsData extends ProtoData
{
    /**
     * @type {NStepsController}
     */
    declare scope : NStepsController;

    get classList() : string[]
    {
        let classList = [];

        if ( this.pending ) {
            classList.push('n-pending');
        }

        if ( this.allowJump ) {
            classList.push('n-jump');
        }

        return this.classRoot(classList);
    }

    get model() : string
    {
        return this.scope.get('modelValue');
    }

    get sorted() : NStepsItemController[]
    {
        return this.scope.get('sorted');
    }

    get value() : string
    {
        return this.scope.get('value');
    }

    get pending() : boolean
    {
        return this.scope.get('pending');
    }

    get allowJump() : boolean
    {
        return this.scope.get('allowJump');
    }

    get renderNavigation() : boolean
    {
        return this.scope.get('renderNavigation');
    }

    get layout() : string[]
    {
        return this.scope.get('layout');
    }

    get renderComplete() : boolean
    {
        return this.scope.get('renderComplete');
    }

    get completeLabel() : string
    {
        return this.scope.get('completeLabel');
    }

    get completeType() : string
    {
        return this.scope.get('completeType');
    }

    get prevText() : string
    {
        return this.scope.get('prevText');
    }

    get nextText() : string
    {
        return this.scope.get('nextText');
    }

}

export default NStepsData;