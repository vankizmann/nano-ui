import { defineConfig } from "vitepress";
import { buildLlms } from "./llms.mts";
import { demoContainer } from "./demo.mts";
import { readdirSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages serves the project under /nano-ui/; a custom domain serves it
// from the root, so the workflow can override the base without a code change.
const base = process.env.DOCS_BASE || '/nano-ui/';

// README.md is included into the docs, so its links must work on GitHub too.
// It links to the published site, and the build turns those back into
// internal links so they stay in the same tab and pass the dead-link check.
// Plain files such as llms.txt, components/switch.md or the demos are no
// pages, so they keep the full URL and open as files.
const siteUrl = 'https://vankizmann.github.io/nano-ui/';

// Each sidebar group as [label, [[page, label], ...]], in the order of the
// old docsify sidebar. The page is the file name in docs/components.
const groups = [
    ['Form', [
        ['form', 'Form'],
        ['button', 'Button'],
        ['switch', 'Switch'],
        ['input', 'Input'],
        ['input-number', 'Input Number'],
        ['textarea', 'Textarea'],
        ['radio', 'Radio'],
        ['checkbox', 'Checkbox'],
        ['select', 'Select'],
        ['file', 'File'],
        ['cascader', 'Cascader'],
        ['datepicker', 'Datepicker'],
        ['timepicker', 'Timepicker'],
        ['datetimepicker', 'Datetimepicker'],
        ['durationpicker', 'Durationpicker'],
        ['transfer', 'Transfer'],
        ['slider', 'Slider'],
    ]],
    ['Data', [
        ['table', 'Table'],
        ['paginator', 'Paginator'],
        ['preview', 'Preview'],
        ['draggable', 'Draggable'],
        ['dragsort', 'Dragsort'],
        ['virtualscroller', 'Virtualscroller'],
    ]],
    ['Others', [
        ['popover', 'Popover'],
        ['confirm', 'Confirm'],
        ['modal', 'Modal'],
        ['drawer', 'Drawer'],
        ['alert', 'Alert'],
        ['notify', 'Notify'],
        ['loader', 'Loader'],
        ['tags', 'Tags'],
        ['tabs', 'Tabs'],
        ['steps', 'Steps'],
        ['rating', 'Rating'],
        ['map', 'Map'],
        ['scrollbar', 'Scrollbar'],
        ['resizer', 'Resizer'],
        ['config', 'Config'],
    ]],
] as [string, string[][]][];

const pages = groups.flatMap(([, items]) => items);

// Each version has its own page in docs/changelog, named after the version
// (3.0.1.md); the sidebar lists them newest first, so a release needs no config edit.
const versions = readdirSync(join(import.meta.dirname, '..', 'docs', 'changelog'))
    .filter((file) => /^\d+\.\d+\.\d+.*\.md$/.test(file))
    .map((file) => file.replace(/\.md$/, ''))
    .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));

const guideItems = [
    {
        text: 'Getting started', link: '/guide/getting-started',
    },
    {
        text: 'Theming', link: '/guide/theming',
    },
    {
        text: 'AI agents', link: '/guide/ai-agents',
    },
    {
        text: 'Performance', link: '/guide/performance',
    },
    {
        text: 'Demo data', link: '/guide/demo-data',
    },
];

const nav = [
    {
        text: 'Guide', items: guideItems,
    },
    {
        text: 'Components', link: '/components/form',
    },
    {
        text: 'Changelog', link: '/changelog/' + versions[0],
    },
    {
        text: 'npm', link: 'https://www.npmjs.com/package/@kizmann/nano-ui',
    },
];

const componentGroups = groups.map(([text, items]) => {

    const links = items.map(([page, label]) => {
        return {
            text: label, link: '/components/' + page,
        };
    });

    return {
        text: text, items: links, collapsed: false,
    };
});

const changelogItems = versions.map((version) => {
    return {
        text: version, link: '/changelog/' + version,
    };
});

const sidebar = [
    {
        text: 'Guide',
        items: guideItems,
    },
    ...componentGroups,
    {
        text: 'Changelog',
        items: changelogItems,
    },
];

const logo = {
    light: '/logo-light.svg', dark: '/logo-dark.svg'
};

const socialLinks = [
    {
        icon: 'github', link: 'https://github.com/vankizmann/nano-ui',
    },
];

// The components draw their icons with Font Awesome classes (see Icons in
// src/index.esm.ts), so the docs load it like an app using nano-ui would.
const head : any = [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }],
    ['link', { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css' }],
];

const localizeSiteLinks = (md : any) => {
    md.core.ruler.push('localize-site-links', (state : any) => {
        for ( const token of state.tokens ) {
            for ( const child of token.children || [] ) {

                const href = child.attrGet && child.attrGet('href');

                if ( child.type !== 'link_open' || !href || /\.(txt|md|html)$/.test(href) ) {
                    continue;
                }

                if ( href.startsWith(siteUrl) ) {
                    child.attrSet('href', '/' + href.slice(siteUrl.length));
                }
            }
        }
    });
};

// The repository root is the VitePress root, so config, theme and build output
// live in /.vitepress while the pages stay in /docs.
export default defineConfig({
    base: base,
    srcDir: 'docs',
    title: 'nano-ui',
    description: 'A Vue 3 component library for desktop applications, built with drag and drop in mind.',
    head: head,
    cleanUrls: true,
    lastUpdated: true,
    markdown: {
        config: (md : any) => {
            localizeSiteLinks(md);
            demoContainer(md);
        },
    },
    vite: {
        // Element Plus is only imported by the benchmark on the performance
        // page; listed here so the dev server bundles it up front instead of
        // reloading the first time the benchmark runs.
        optimizeDeps: {
            include: [
                'element-plus',
            ],
        },
        resolve: {
            // nano-ui imports pico-js and Vue itself; one copy of each keeps
            // the components and the docs app on the same Vue instance.
            dedupe: [
                'vue', '@kizmann/pico-js'
            ],
            // The examples in docs/examples import the shared demo data as
            // "@demo-data", which reads better in the shown source than a path.
            alias: {
                '@demo-data': join(import.meta.dirname, 'theme', 'demo-data.ts'),
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler',
                },
            },
        },
    },
    buildEnd: (site : any) => {
        buildLlms(site.outDir, pages, siteUrl);
    },
    themeConfig: {
        logo: logo,
        siteTitle: false,
        nav: nav,
        sidebar: sidebar,
        outline: 'deep',
        socialLinks: socialLinks,
        search: {
            provider: 'local',
        },
        editLink: {
            pattern: 'https://github.com/vankizmann/nano-ui/edit/master/docs/:path',
        },
    },
});