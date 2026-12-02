import { SetupContext } from "vue";
import { Mix } from "@kizmann/pico-js";
import { ProtoController } from "../../../root/index.ts";
import { NStepsItemView } from "./NStepsItemView.ts";
import { NStepsItemData } from "./NStepsItemData.ts";

export class NStepsItemController extends ProtoController
{
    /**
     * @type {NStepsItemController}
     */
    declare scope : NStepsItemController;

    /**
     * @type {NStepsItemData}
     */
    declare data : NStepsItemData;

    /**
     * @type {NStepsItemView}
     */
    declare view : NStepsItemView;

    constructor(props : any, context : SetupContext)
    {
        super(props, context);

        [this.view, this.data] = [
            new NStepsItemView(this),
            new NStepsItemData(this),
        ];

        this.setup();
    }

    setup()
    {
        super.setup();

        this.makeUID();

        this.injectRef([
            'steps', 'NSteps'
        ]);

        return this;
    }

    onMounted()
    {
        this.ncx('steps')?.append(this);
    }

    onUnmounted()
    {
        this.ncx('steps')?.remove(this);
    }

    isVisible() : boolean
    {
        const { data } = this;

        if ( Mix.isEmpty(data.name) ) {
            return false;
        }

        return this.ncx('steps')?.data.value === data.name;
    }

}

export default NStepsItemController;