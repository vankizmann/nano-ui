# AGENTS.md

## Syntax

Before writing or editing any source file, read `.docs/SYNTAX.md`. It explains how
`.editorconfig`, `.docs/syntax/DEFAULT.md` and the per-language files stack, and which
file to read for each language.

## Docs

The docs are a VitePress site: config, theme and the llms.txt generator live in `/.vitepress`,
the pages in `/docs`. `bun run docs:dev` serves them, `bun run docs:build` builds them.

- Each sidebar entry is one page in `docs/components/`, listed in `groups` in
  `.vitepress/config.mts`. `docs/components/switch.md` is the template for a page.
- A component's section is headed with its tag, such as `## n-switch`, and holds `### Props`,
  `### Events` and `### Slots` tables. A global helper's section is headed like
  `## Notify.make()`. The first sentence after either heading goes into `llms.txt`.
- Each example is a single file component in `docs/examples/<page>/<name>.vue`, template
  first, then a `<script>` in the Options API with everything it uses, so the shown source is
  complete. `data()` holds only state the demo changes (`v-model`, assignments); values it never
  changes, such as the size and type option lists, go into `computed` with a lowercase
  name (`sizes()`). The props a demo lets the reader change sit in a `binds` object applied
  with `v-bind="binds"`, and the values the components write sit in a `form` object
  (`v-model="form.value"`). A large list that is state is wrapped in `markRaw()`. `Alert`, `Confirm` and
  `Notify` are global properties, so templates call them directly and methods use `this.`. A
  page embeds it with `::: demo <page>/<name>`, an optional markdown description, and `:::`.
  It renders as a demo block (`.vitepress/theme/DemoBlock.vue`): the example running live,
  the description, and the full source in a collapsible panel. The lists an
  example offers or shows (sizes, types, options, sample records) are not written into it:
  they live in `.vitepress/theme/demo-data.ts`, and the example imports them from
  `@demo-data` under the notice comment the other examples carry and returns each from a
  computed. A block whose example imports from `@demo-data` links to `docs/guide/demo-data.md`,
  which prints the lists; add a row to its table when adding a list. Examples load in the
  browser only, so they may import pico-js.
- Each block is an error boundary: an example that throws shows an error panel instead of
  stopping the other demos on the page, so check a new example in the browser, not only the
  build.
- When a change adds, removes or renames a prop, event or slot, update the component's table in
  the same change.

## Changelog

Every change a user of the package can notice gets a changelog entry in the same change:
a fixed bug, a new or changed component, prop, event or slot, a changed default, a new,
renamed or reformatted file in `dist/`, or a change to the `package.json` fields that pick
the entry point (`main`, `exports`, `type`, `files`). Refactors, tests, docs and tooling
stay out.

- Each version is one page in `docs/changelog/`, named after the version, such as
  `docs/changelog/3.0.2.md`. The sidebar lists the files there, newest first, so a new
  version needs no config edit. Add to the newest page while it is unreleased, and
  create the next one after a release.
- The page starts with `# 3.0.2` and `Released 2026-12-01.`; when the release date shifts,
  update the date.
- Then comes `## Changelog` with a plain list, one line per change. New, changed, renamed,
  deprecated and removed things all go into this list; there are no category headings
  for them.
- When a change needs code to be updated, the same line names the quick fix, for example
  ``- `n-switch` drops `inline`. Quick fix: remove the attribute.``
- Bug fixes follow in a `## Fixed` list. Name the component and prop as the docs do
  (`n-select`, `n-table-column` `sort`) and say what happens now and what happened before,
  in one or two sentences.