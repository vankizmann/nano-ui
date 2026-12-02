import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { readExample } from "./demo.mts";

// Builds llms.txt (an index that tells agents which component fits a task),
// llms-full.txt (every component page in one file) and a raw markdown copy of
// each component page. Everything is read from docs/components, so it never
// drifts from the docs.

const docsDir = join(import.meta.dirname, '..', 'docs');

// The same rules VitePress uses for heading ids: "n-form-item" stays
// "n-form-item", "Notify()" becomes "notify".
const slugify = (value : string) : string => {
    return value.normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/^(\d)/, '_$1')
        .toLowerCase();
};

// Markdown links and emphasis read as noise in a one-line summary.
const plain = (value : string) : string => {
    return value.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .trim();
};

const firstSentence = (value : string) : string => {

    const match = value.match(/^(.+?\.)(\s|$)/);

    return plain(match ? match[1] : value);
};

// A ::: demo container names an example file. Without the docs app there is
// nothing to run, so it becomes the example's full source as a vue code
// block, after its description.
const portable = (source : string) : string => {

    const demos = /^:::\s*demo\s+(\S+)\s*\n([\s\S]*?)^:::\s*$/gm;

    return source.replace(demos, (match : string, path : string, description : string) => {

        const text = description.trim();

        return (text ? text + '\n\n' : '') + '```vue\n' + readExample(path) + '\n```';
    }).trim() + '\n';
};

type Entry = {
    name : string, summary : string, anchor : string,
};

type Page = {
    intro : string, entries : Entry[],
};

// An entry is a heading that names a component, such as "## n-form-item", or
// a global function, such as "## Notify()". Other headings only group sections.
export function parsePage(source : string) : Page {

    const lines = portable(source).split('\n');

    const page : Page = {
        intro: '', entries: [],
    };

    let [entry, section, inCode] = [
        null as Entry | null, '', false
    ];

    for ( const line of lines ) {

        if ( line.startsWith('```') ) {
            inCode = ! inCode;
            continue;
        }

        if ( inCode ) {
            continue;
        }

        const heading = line.match(/^(#{2,3}) (.+)$/);

        if ( heading && heading[1] === '##' ) {

            section = heading[2];
            entry = null;

            if ( /^(n-[a-z-]+|[A-Z][\w.]*\(\))$/.test(section) ) {

                entry = {
                    name: section, summary: '', anchor: slugify(section),
                };

                page.entries.push(entry);
            }

            continue;
        }

        if ( heading ) {
            continue;
        }

        const text = line.trim();

        if ( ! page.intro && ! section && text && ! text.startsWith('#') ) {
            page.intro = firstSentence(text);
        }

        if ( entry && ! entry.summary && text && /^[A-Z`]/.test(text) && ! text.startsWith('**') && ! text.startsWith('|') ) {
            entry.summary = firstSentence(text);
        }
    }

    return page;
}

const guide = (siteUrl : string) : string => {
    return `# nano-ui

> nano-ui is a Vue 3 component library for desktop-style applications: forms, pickers, tables, drag and drop lists, popovers, modals and notifications. Every component is registered globally by the \`Install\` plugin and used in templates as \`<n-...>\`, such as \`<n-select v-model="value" :options="options" />\`. It depends on @kizmann/pico-js.

Install with \`npm install @kizmann/nano-ui @kizmann/pico-js\` and register the plugin:

\`\`\`js
import { createApp } from "vue";
import * as pi from "@kizmann/pico-js";
import { Install } from "@kizmann/nano-ui";

globalThis.pi = pi;

createApp(App).use(Install).mount('#app');
\`\`\`

Load the styles with \`dist/nano-ui.css\` and a theme such as \`dist/themes/default.css\`. Icons are Font Awesome classes, so the app loads Font Awesome.

## How to find a matching component

1. Pick the component by what the user interacts with, using the list under "Components".
2. Open its page (or markdown file) and read the props, events and slots tables before using it.
3. Props are written in templates in kebab-case (\`on-value\`), and \`v-model\` binds \`modelValue\`.
4. Alert, Confirm and Notify are global helpers called as \`Notify.make(text, type)\`, not components.

Everything in one file: ${siteUrl}llms-full.txt
`;
};

export function buildLlms(outDir : string, list : string[][], siteUrl : string) : void {

    const pages = list.map(([file, label]) => {

        const source = portable(readFileSync(join(docsDir, 'components', file + '.md'), 'utf8'));

        return {
            file, label, source, ...parsePage(source),
        };
    });

    let index = guide(siteUrl) + '\n## Components\n\n';

    for ( const page of pages ) {
        index += `- [${page.label}](${siteUrl}components/${page.file}.md): ${page.intro}\n`;
    }

    for ( const page of pages ) {

        index += `\n## ${page.label}\n\n${page.intro}\n\n`;

        for ( const entry of page.entries ) {
            index += `- [\`${entry.name}\`](${siteUrl}components/${page.file}#${entry.anchor}): ${entry.summary}\n`;
        }
    }

    const full = pages.map((page) => page.source.trim()).join('\n\n---\n\n');

    mkdirSync(join(outDir, 'components'), {
        recursive: true,
    });

    for ( const page of pages ) {
        writeFileSync(join(outDir, 'components', page.file + '.md'), page.source);
    }

    writeFileSync(join(outDir, 'llms.txt'), index.trim() + '\n');
    writeFileSync(join(outDir, 'llms-full.txt'), guide(siteUrl).trim() + '\n\n---\n\n' + full + '\n');
}