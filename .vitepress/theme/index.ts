import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { defineAsyncComponent, h, onMounted, watch } from "vue";
import DemoBlock from "./DemoBlock.vue";
import HomeDemo from "./HomeDemo.vue";
import "../theme.css";

// nano-ui reads pico-js from globalThis.pi and measures the DOM while it
// renders, so it is installed on the client only. Its styles load everywhere,
// so the page does not jump when the demos mount.
import "../../src/index.scss";
import "./nano-theme.scss";

export default {
    extends: DefaultTheme,
    Layout() {

        // The home page shows a live table between the hero and the features.
        return h(DefaultTheme.Layout, null, {
            'home-features-before': () => h(HomeDemo),
        });
    },
    async enhanceApp({ app } : any) {

        app.component('DemoBlock', DemoBlock);

        // The render benchmark of the performance page; loaded only there.
        app.component('Benchmark', defineAsyncComponent(() => import("./Benchmark.vue")));

        if ( import.meta.env.SSR ) {
            return;
        }

        // enhanceApp is awaited before the docs app starts, so a failing
        // install would take every page down. Without it only the demos are
        // missing; each DemoBlock then shows its error.
        try {

            const { installNano } = await import("./nano.ts");

            installNano(app);

        } catch ( error ) {
            console.error('[nano-ui docs] nano-ui failed to install, the demos will not run:', error);
        }
    },
    setup()
    {
        const { isDark } = useData();

        // nano-ui takes its base size, base colour and theme from classes on
        // an ancestor. Teleported popovers and modals land in <body>, so the
        // classes go there, and the theme follows the appearance switch.
        onMounted(() => {

            document.body.classList.add('n-size-md', 'n-type-primary');

            watch(isDark, (value) => {
                document.body.classList.toggle('n-theme-dark', value);
                document.body.classList.toggle('n-theme-light', ! value);
            }, {
                immediate: true,
            });
        });
    },
};