import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Each example is a single file component in docs/examples, such as
// docs/examples/switch/basic.vue, so a reader sees its whole source: the
// template and the script with its state. A page embeds one with
//
//     ::: demo switch/basic
//     Optional description, in markdown.
//     :::
//
// and gets a DemoBlock (theme/DemoBlock.vue): the example running live, the
// description, and the highlighted source in a collapsed panel, with a link
// to the demo data page when the example imports from "@demo-data". The source is
// read and highlighted here at build time; the block loads the component
// itself in the browser.

export const examplesDir = join(import.meta.dirname, '..', 'docs', 'examples');

export const demoPattern = /^:::\s*demo\s+(\S+)\s*$/;

export function readExample(path : string) : string {

    const file = join(examplesDir, path + '.vue');

    if ( ! existsSync(file) ) {
        throw new Error(`::: demo ${path}: ${file} does not exist`);
    }

    return readFileSync(file, 'utf8').trim();
}

export function demoContainer(md : any) : void {

    md.block.ruler.before('fence', 'demo', (state : any, startLine : number, endLine : number, silent : boolean) => {

        const line = state.src.slice(state.bMarks[startLine] + state.tShift[startLine], state.eMarks[startLine]);

        const match = line.match(demoPattern);

        if ( ! match ) {
            return false;
        }

        let [next, closed] = [
            startLine + 1, false
        ];

        for ( ; next < endLine; next ++ ) {

            const text = state.src.slice(state.bMarks[next] + state.tShift[next], state.eMarks[next]);

            if ( text.trim() === ':::' ) {
                closed = true;
                break;
            }
        }

        if ( ! closed ) {
            return false;
        }

        if ( silent ) {
            return true;
        }

        const description = state.src.slice(state.bMarks[startLine + 1], state.bMarks[next]).trim();

        const open = state.push('demo_open', 'div', 1);

        open.block = true;
        open.map = [startLine, next + 1];
        open.meta = {
            path: match[1], source: readExample(match[1]), description: description !== '',
        };

        // The description is parsed as markdown inside the block.
        const [parentType, lineMax] = [
            state.parentType, state.lineMax
        ];

        state.parentType = 'container';
        state.lineMax = next;

        state.md.block.tokenize(state, startLine + 1, next);

        [state.parentType, state.lineMax] = [
            parentType, lineMax
        ];

        const close = state.push('demo_close', 'div', -1);

        close.block = true;
        close.meta = open.meta;

        state.line = next + 1;

        return true;
    }, {
        alt: [
            'paragraph', 'reference', 'blockquote', 'list'
        ],
    });

    md.renderer.rules.demo_open = (tokens : any, index : number) => {

        const { path, source, description } = tokens[index].meta;

        // An example that imports shared lists gets a link to the page that
        // prints them, as its source only names them.
        const shared = source.includes('"@demo-data"') ? ' shared' : '';

        return `<DemoBlock path="${path}"${shared}>` + (description ? '<template #description>' : '');
    };

    // The source goes through the normal fence renderer, so it is highlighted
    // and gets the copy button like every other code block.
    md.renderer.rules.demo_close = (tokens : any, index : number, options : any, env : any, self : any) => {

        const { source, description } = tokens[index].meta;

        const fence = new tokens[index].constructor('fence', 'code', 0);

        fence.info = 'vue';
        fence.content = source + '\n';

        const code = self.rules.fence([fence], 0, options, env, self);

        return (description ? '</template>' : '') + `<template #code>${code}</template></DemoBlock>\n`;
    };
}