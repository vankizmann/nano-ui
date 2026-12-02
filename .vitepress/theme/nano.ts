import * as pi from "@kizmann/pico-js";
import { Install } from "../../src/index.esm.ts";

// Install expects the browser build of pico-js on globalThis.pi, the way an
// app loading both from a CDN would have it.
export function installNano(app : any) : void {

    if ( ! globalThis.pi ) {
        globalThis.pi = pi;
    }

    app.use(Install);
}