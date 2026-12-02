import { App } from "vue";
import NSteps from "./js/steps/NSteps.ts";
import NStepsItem from "./js/steps-item/NStepsItem.ts";

export default function (App : App) {
    App.component(NSteps.name, NSteps);
    App.component(NStepsItem.name, NStepsItem);
}