import { ProtoData } from "../../../root/index.ts";
import NStepsItemController from "./NStepsItemController.ts";

export class NStepsItemData extends ProtoData
{
    /**
     * @type {NStepsItemController}
     */
    declare scope : NStepsItemController;

    get classList() : string[]
    {
        let classList = [];

        return this.classRoot(classList);
    }

    get name() : string
    {
        return this.scope.get('name');
    }

    get sort() : number
    {
        return this.scope.get('sort');
    }

    get label() : string
    {
        return this.scope.get('label');
    }

    get description() : string
    {
        return this.scope.get('description');
    }

    get beforeOpen() : Function
    {
        return this.scope.get('beforeOpen');
    }

    get beforeClose() : Function
    {
        return this.scope.get('beforeClose');
    }

}

export default NStepsItemData;