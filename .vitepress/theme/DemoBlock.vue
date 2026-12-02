<script setup lang="ts">
import { defineAsyncComponent, onErrorCaptured, ref } from "vue";
import { withBase } from "vitepress";

// A demo box in the style of the Element UI docs: the example running live
// on top, an optional description, its source collapsed below, and a bar at
// the bottom that shows or hides it. The ::: demo container in demo.mts
// passes the example's path and fills the description and code slots.
const props = defineProps({
    path: { type: String, required: true },
    shared: { type: Boolean, default: false },
});

// Examples load on demand, so a page only fetches its own, and only in the
// browser: the demo sits in <ClientOnly>, so the server never imports one.
const examples = import.meta.glob('../../docs/examples/**/*.vue');

const loader = examples[`../../docs/examples/${props.path}.vue`];

const example = loader ? defineAsyncComponent(loader as any) : null;

const open = ref(false);

// Each block is an error boundary. Without it one throwing demo aborted the
// client mount of the whole page and no demo on it ran. An error from this
// demo (render, setup, hooks, event handlers, teleported popovers) stops
// here: the demo is swapped for a message and the rest of the page goes on.
const [error, attempt] = [
    ref(''), ref(0),
];

onErrorCaptured((value : any) => {

    error.value = value?.message || String(value);

    console.error('[nano-ui docs] A demo failed:', value);

    return false;
});

// Remounts the demo from scratch, for errors that came from one bad click.
const retry = () => {

    error.value = '';

    attempt.value ++;
};
</script>

<template>
    <div class="demo-block" :class="{ 'is-open': open }">
        <div class="demo vp-raw">
            <div class="demo-block__error" v-if="error" role="alert">
                <strong>This demo stopped with an error.</strong>
                <code>{{ error }}</code>
                <button type="button" @click="retry">Retry</button>
            </div>
            <div class="demo-block__error" v-else-if="! example" role="alert">
                <strong>docs/examples/{{ path }}.vue was not found.</strong>
            </div>
            <ClientOnly v-else>
                <component :is="example" :key="attempt" />
            </ClientOnly>
        </div>
        <div class="demo-block__description" v-if="$slots.description">
            <slot name="description" />
        </div>
        <div class="demo-block__code" v-show="open">
            <p class="demo-block__shared" v-if="shared">
                The lists this example imports from <code>@demo-data</code> are printed on the
                <a :href="withBase('/guide/demo-data')">Demo data</a> page.
            </p>
            <slot name="code" />
        </div>
        <button class="demo-block__toggle" type="button" :aria-expanded="open" @click="open = ! open">
            <span class="demo-block__arrow" aria-hidden="true"></span>
            <span>{{ open ? 'Hide code' : 'Show code' }}</span>
        </button>
    </div>
</template>

<style scoped>
.demo-block {
    margin: 16px 0;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    transition: box-shadow 0.25s;
}

.demo-block:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.demo-block__error {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 20px 24px;
    font-size: 14px;
    color: var(--vp-c-danger-1);
    background-color: var(--vp-c-danger-soft);
    border-radius: 8px 8px 0 0;
}

.demo-block__error code {
    color: var(--vp-c-text-2);
}

.demo-block__error button {
    padding: 0 14px;
    line-height: 30px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 6px;
    color: var(--vp-c-text-1);
    background-color: var(--vp-c-bg);
}

.demo-block__error button:hover {
    border-color: var(--vp-c-brand-1);
}

.demo-block__description {
    padding: 16px 24px;
    border-top: 1px solid var(--vp-c-divider);
    font-size: 14px;
    color: var(--vp-c-text-2);
}

.demo-block__description :deep(p) {
    margin: 0;
}

.demo-block__description :deep(p + p) {
    margin-top: 8px;
}

.demo-block__code {
    border-top: 1px solid var(--vp-c-divider);
}

.demo-block__shared {
    margin: 0;
    padding: 12px 24px;
    border-bottom: 1px solid var(--vp-c-divider);
    font-size: 14px;
    color: var(--vp-c-text-2);
}

.demo-block__shared a {
    color: var(--vp-c-brand-1);
}

/* The highlighted block keeps its look but sits flush inside the frame. */
.demo-block__code :deep(div[class*="language-"]) {
    margin: 0;
    border-radius: 0;
}

.demo-block__toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    height: 44px;
    border-top: 1px solid var(--vp-c-divider);
    border-radius: 0 0 8px 8px;
    font-size: 14px;
    color: var(--vp-c-text-3);
    background-color: var(--vp-c-bg);
    cursor: pointer;
    transition: color 0.25s, background-color 0.25s;
}

.demo-block__toggle:hover,
.demo-block__toggle:focus-visible {
    color: var(--vp-c-brand-1);
    background-color: var(--vp-c-bg-soft);
}

/* While the code is open the bar sticks to the bottom of the window, so a
 * long example can be closed again without scrolling back down. */
.demo-block.is-open .demo-block__toggle {
    position: sticky;
    bottom: 0;
    z-index: 1;
}

.demo-block__arrow {
    width: 7px;
    height: 7px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: translateY(-2px) rotate(45deg);
    transition: transform 0.25s;
}

.demo-block.is-open .demo-block__arrow {
    transform: translateY(2px) rotate(-135deg);
}
</style>