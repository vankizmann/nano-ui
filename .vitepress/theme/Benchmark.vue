<script setup lang="ts">
import { createApp, h, nextTick, ref, resolveComponent, shallowRef } from "vue";
import elementStyle from "element-plus/dist/index.css?raw";

// Render benchmark for docs/guide/performance.md: mounts each component in a
// fresh Vue app on a visible 800 × 400 stage and measures from mount() until
// the browser has painted (a frame plus a task). Every case runs once to warm
// up, then five times; the table shows the median. Element Plus and its
// CSS load only when a run starts, so neither reaches other pages. The
// results also land on window.__benchmark, which the published numbers were
// read from.

const props = defineProps<{
    groups? : string;
}>();

const running = ref(false);
const status = ref('');
const results = shallowRef<any[]>([]);
const stage = ref<HTMLElement | null>(null);

let libs : any = null;

// A plain CSS import would be merged into the stylesheet of every docs page.
// A ?url import emits a second stylesheet that VitePress then linked into every
// page instead of the theme's own, which left the built site unstyled. The
// styles come as text inside this lazy chunk and are added when a run starts.
function loadStyle(css : string) : Promise<void> {

    if ( document.getElementById('benchmark-element-plus') ) {
        return Promise.resolve();
    }

    const style = document.createElement('style');

    style.id = 'benchmark-element-plus';
    style.textContent = css;

    document.head.appendChild(style);

    return Promise.resolve();
}

async function loadLibs() : Promise<any> {

    if ( libs ) {
        return libs;
    }

    const [nano, element] = await Promise.all([
        import("../../src/index.esm.ts"),
        import("element-plus"),
        loadStyle(elementStyle),
    ]);

    return libs = { nano: nano.Install, element: element.default };
}

function rows(count : number) : any[] {
    return Array.from({ length: count }, (value, index) => {
        return {
            id: index, name: `Name ${index}`, email: `user${index}@example.com`, city: `City ${index % 50}`,
        };
    });
}

// Ten nodes per branch: one parent with nine children, all expanded.
function tree(count : number) : any[] {

    const result = [];

    for ( let index = 0; index < count; index += 10 ) {

        const children = Array.from({ length: Math.min(9, count - index - 1) }, (value, offset) => {
            return { id: index + offset + 1, label: `Node ${index + offset + 1}` };
        });

        result.push({ id: index, label: `Node ${index}`, children });
    }

    return result;
}

function options(count : number) : any[] {
    return Array.from({ length: count }, (value, index) => {
        return { value: index, label: `Option ${index}` };
    });
}

const columns = [
    { key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'city', label: 'City' },
];

// Each case: a library, a variant and a render function for its data.
const cases : any = {

    table: {
        sizes: [100, 500, 2500],
        data: rows,
        variants: [
            {
                lib: 'nano', name: 'n-table', rows: '.n-draglist-item', render: (items : any[]) => h(resolve('n-table'), { items, style: 'height: 400px;' }, () => columns.map((col) => {
                    return h(resolve('n-table-column'), { prop: col.key, label: col.label, type: 'string' });
                })),
            },
            {
                lib: 'element', name: 'el-table', rows: '.el-table__row', render: (items : any[]) => h(resolve('el-table'), { data: items, height: 400 }, () => columns.map((col) => {
                    return h(resolve('el-table-column'), { prop: col.key, label: col.label });
                })),
            },
            {
                lib: 'element', name: 'el-table-v2', rows: '.el-table-v2__row', render: (items : any[]) => h(resolve('el-table-v2'), {
                    data: items, width: 800, height: 400, columns: columns.map((col) => ({ key: col.key, dataKey: col.key, title: col.label, width: 200 })),
                }),
            },
        ],
    },

    tree: {
        sizes: [100, 500, 2500],
        data: tree,
        variants: [
            {
                lib: 'nano', name: 'n-draglist', rows: '.n-draglist-item', render: (items : any[]) => h(resolve('n-draglist'), {
                    items, childProp: 'children', expanded: items.map((item) => item.id), style: 'height: 400px;',
                }, {
                    default: ({ item } : any) => h('span', item.label),
                }),
            },
            {
                lib: 'element', name: 'el-tree', rows: '.el-tree-node', render: (items : any[]) => h('div', { style: 'height: 400px; overflow: auto;' }, [
                    h(resolve('el-tree'), { data: items, nodeKey: 'id', defaultExpandAll: true }),
                ]),
            },
            {
                lib: 'element', name: 'el-tree-v2', rows: '.el-tree-node', render: (items : any[]) => h(resolve('el-tree-v2'), {
                    data: items, height: 400, defaultExpandedKeys: items.map((item) => item.id), props: { value: 'id', label: 'label', children: 'children' },
                }),
            },
        ],
    },

    select: {
        sizes: [100, 500, 2500],
        data: options,
        open: true,
        variants: [
            {
                lib: 'nano', name: 'n-select', rows: '.n-select', render: (items : any[]) => h(resolve('n-select'), {
                    modelValue: null, options: items, valueProp: 'value', labelProp: 'label',
                }),
            },
            {
                lib: 'element', name: 'el-select', rows: '.el-select', render: (items : any[]) => h(resolve('el-select'), { modelValue: null, style: 'width: 240px;' }, () => items.map((item) => {
                    return h(resolve('el-option'), { key: item.value, value: item.value, label: item.label });
                })),
            },
            {
                lib: 'element', name: 'el-select-v2', rows: '.el-select', render: (items : any[]) => h(resolve('el-select-v2'), {
                    modelValue: null, options: items, style: 'width: 240px;',
                }),
            },
        ],
    },

};

let currentApp : any = null;

// Called inside the render function, so it resolves against the app that is
// being measured.
function resolve(name : string) : any {
    return resolveComponent(name);
}

function paint() : Promise<void> {
    return new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0)));
}

// Opens the dropdown the way a user does and waits until its options paint.
async function open(el : HTMLElement, lib : string) : Promise<void> {

    const target : any = el.querySelector(lib === 'nano' ? '.n-select' : '.el-select__wrapper');

    // nano-ui reads the pointer position, so the events carry the centre of
    // the field, which is on screen.
    const rect = target.getBoundingClientRect();

    const init = {
        bubbles: true, cancelable: true, button: 0, buttons: 1, view: window,
        clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2,
    };

    // Like a real press, the events go to the innermost element under the
    // pointer: nano-ui checks that the pressed element sits inside the
    // popover's target, which is a child of the field.
    const pressed = document.elementFromPoint(init.clientX, init.clientY) || target;

    for ( const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'] ) {
        pressed.dispatchEvent(new PointerEvent(type, init));
    }

    for ( let tries = 0; tries < 200; tries ++ ) {

        await paint();

        const items = document.querySelectorAll(lib === 'nano' ? '.n-popover-option' : '.el-select-dropdown__item');

        if ( [...items].some((item : any) => item.offsetParent !== null) ) {
            return;
        }
    }
}

async function measure(variant : any, data : any[], withOpen : boolean) : Promise<number[]> {

    const el = document.createElement('div');

    el.className = 'benchmark-case';
    stage.value!.appendChild(el);

    currentApp = createApp({ render: () => variant.render(data) });
    currentApp.use(variant.lib === 'nano' ? libs.nano : libs.element);

    const start = performance.now();

    currentApp.mount(el);
    await nextTick();

    // Some components render their rows a frame or more after mount, so the
    // time runs until the first rows are in the DOM and painted.
    while ( ! el.querySelector(variant.rows) && performance.now() - start < 60000 ) {
        await paint();
    }

    await paint();

    const mounted = performance.now() - start;
    const nodes = el.querySelectorAll(variant.rows).length;

    let opened = NaN;

    if ( withOpen ) {
        const begin = performance.now();
        await open(el, variant.lib);
        opened = performance.now() - begin;
    }

    currentApp.unmount();
    el.remove();

    // Teleported dropdowns stay on body after unmount in some versions.
    document.querySelectorAll('body > .n-popover, body > .el-popper').forEach((node) => node.remove());

    currentApp = null;

    await paint();

    return [mounted, opened, nodes];
}

function median(values : number[]) : number {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
}

async function run() : Promise<void> {

    running.value = true;
    results.value = [];

    await loadLibs();
    await nextTick();

    stage.value!.scrollIntoView({ block: 'center' });

    const groups = (props.groups || 'table,tree,select').split(',');
    const list : any[] = [];

    for ( const group of groups ) {

        const config = cases[group];

        for ( const size of config.sizes ) {

            const data = config.data(size);
            const repeats = 5;

            const row : any = { group, size, values: {} };

            for ( const variant of config.variants ) {

                status.value = `${variant.name}, ${size} items`;

                const mounts : number[] = [];
                const opens : number[] = [];

                for ( let index = 0; index <= repeats; index ++ ) {

                    const [mounted, opened, nodes] = await measure(variant, data, config.open);

                    row.nodes = { ...row.nodes, [variant.name]: nodes };

                    if ( index > 0 ) {
                        mounts.push(mounted);
                        opens.push(opened);
                    }
                }

                row.values[variant.name] = {
                    mount: median(mounts), open: config.open ? median(opens) : null,
                };
            }

            list.push(row);
            results.value = [...list];
        }
    }

    (window as any).__benchmark = list;

    status.value = 'Done';
    running.value = false;
}

function format(value : number | null) : string {

    if ( value == null || isNaN(value) ) {
        return '–';
    }

    return value < 10 ? `${value.toFixed(1)} ms` : `${Math.round(value)} ms`;
}

function variantsOf(group : string) : string[] {
    return cases[group].variants.map((variant : any) => variant.name);
}

defineExpose({ run });
</script>

<template>
    <div class="benchmark">
        <div class="benchmark__bar">
            <button class="benchmark__run" type="button" :disabled="running" @click="run">
                {{ running ? 'Running…' : 'Run in this browser' }}
            </button>
            <span class="benchmark__status">{{ status }}</span>
        </div>
        <table v-if="results.length" class="benchmark__table">
            <template v-for="group in [...new Set(results.map((row) => row.group))]" :key="group">
                <thead>
                    <tr>
                        <th>{{ group }}</th>
                        <th v-for="name in variantsOf(group)" :key="name"><code>{{ name }}</code></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in results.filter((row) => row.group === group)" :key="row.size">
                        <td>{{ row.size }} items</td>
                        <td v-for="name in variantsOf(group)" :key="name">
                            {{ format(row.values[name]?.mount) }}
                            <template v-if="row.values[name]?.open != null"> / {{ format(row.values[name].open) }}</template>
                        </td>
                    </tr>
                </tbody>
            </template>
        </table>
        <div ref="stage" class="benchmark__stage n-theme-light n-size-md n-type-primary" :class="{ 'is-running': running }" />
    </div>
</template>

<style scoped>
.benchmark {
    margin: 16px 0;
}

.benchmark__bar {
    display: flex;
    align-items: center;
    gap: 12px;
}

.benchmark__run {
    padding: 0 16px;
    line-height: 36px;
    border-radius: 8px;
    color: var(--vp-button-brand-text);
    background: var(--vp-button-brand-bg);
    font-weight: 500;
}

.benchmark__run:disabled {
    opacity: 0.6;
}

.benchmark__status {
    font-size: 14px;
    color: var(--vp-c-text-2);
}

.benchmark__stage {
    position: relative;
    width: 800px;
    max-width: 100%;
    height: 0;
    overflow: hidden;
}

.benchmark__stage.is-running {
    height: 400px;
    margin-top: 16px;
    border: 1px solid var(--vp-c-divider);
}

.benchmark__stage :deep(.benchmark-case) {
    position: absolute;
    inset: 0;
    width: 800px;
    height: 400px;
}
</style>
