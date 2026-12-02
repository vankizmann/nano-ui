<script setup lang="ts">
import { defineAsyncComponent, onErrorCaptured, ref } from "vue";
import { withBase } from "vitepress";

// The table demo on the home page, between the hero and the features. A home
// page has no markdown body to hold a ::: demo block, so this frames the
// example itself and links to the table page instead of showing the source.
const example = defineAsyncComponent(() => import("../../docs/examples/home/table.vue"));

// Like a DemoBlock, the demo is an error boundary, so a throwing table shows a
// message instead of taking the home page down.
const error = ref('');

onErrorCaptured((value : any) => {

    error.value = value?.message || String(value);

    console.error('[nano-ui docs] The home demo failed:', value);

    return false;
});
</script>

<template>
    <div class="home-demo">
        <div class="home-demo__frame">
            <div class="demo vp-raw">
                <div class="home-demo__error" v-if="error" role="alert">
                    <strong>This demo stopped with an error.</strong>
                    <code>{{ error }}</code>
                </div>
                <ClientOnly v-else>
                    <component :is="example" />
                </ClientOnly>
            </div>
            <div class="home-demo__footer">
                <span>Drag the rows into each other, or sort, filter, select and expand them.</span>
                <a :href="withBase('/components/table')">More table examples</a>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* The same width and side padding as the features below. */
.home-demo {
    padding: 0 24px 48px;
}

@media (min-width: 640px) {
    .home-demo {
        padding: 0 48px 64px;
    }
}

@media (min-width: 960px) {
    .home-demo {
        padding: 0 64px 64px;
    }
}

.home-demo__frame {
    max-width: 1152px;
    margin: 0 auto;
    overflow: hidden;
    border-radius: 12px;
    background-color: var(--vp-c-bg);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.home-demo .demo {
    padding: 16px;
    border-radius: 0;
}

.home-demo__error {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    color: var(--vp-c-danger-1);
}

.home-demo__footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 16px;
    padding: 14px 20px;
    border-top: 1px solid var(--vp-c-divider);
    font-size: 14px;
    color: var(--vp-c-text-2);
}

.home-demo__footer a {
    font-weight: 500;
    color: var(--vp-c-brand-1);
}
</style>