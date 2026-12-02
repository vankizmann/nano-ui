# AI agents

nano-ui publishes its component reference in a form that AI coding agents can read, so an agent
working in your project can use an existing component, with the right props, instead of building
its own.

## The files

| File | What it holds |
| ---- | ------------- |
| [`/llms.txt`](https://vankizmann.github.io/nano-ui/llms.txt) | An index: how to install and use the library, one line per page, and every component with a one-line description and a link to its section. |
| [`/llms-full.txt`](https://vankizmann.github.io/nano-ui/llms-full.txt) | Every component page in one plain-text file, with props, events, slots and examples. |
| `/components/<page>.md` | The markdown source of each component page, for example [`/components/select.md`](https://vankizmann.github.io/nano-ui/components/select.md). |

`llms.txt` follows the [llms.txt convention](https://llmstxt.org): a markdown file at the site
root that tells language models what a site contains and where to read more.

## How an agent finds a component

1. **Pick the page** by what the user interacts with: `Select` for a dropdown, `Datepicker` for
   dates, `Table` for rows of data, `Draggable` for sortable lists and trees, and so on.
2. **Scan the components** on that page. Each line reads like this:

   ```md
   - [`n-switch`](…/components/switch#n-switch): A toggle that writes on-value or off-value to its v-model.
   ```

3. **Read the props, events and slots** of the component before using it. Props are written in
   kebab-case in templates, and `v-model` binds `modelValue`.
4. **Use the global helpers** `Alert.make`, `Confirm.make` and `Notify.make` for dialogs and
   notifications instead of building them from a modal.

## Using it in your project

Point your agent at the index in its instruction file, such as `AGENTS.md` or `CLAUDE.md`:

```md
## nano-ui

This project uses @kizmann/nano-ui for its Vue components. Before building a form control,
picker, table, list, popover, modal or notification, look for an existing component in
https://vankizmann.github.io/nano-ui/llms.txt and read its props before using it.
```

An agent that cannot fetch web pages can read the same information from the docs source: the
component pages live in `docs/components/` of the repository.

## How the files are made

The files are generated from the component pages on every docs build (`bun run docs:build`), by
`.vitepress/llms.mts`. They are not checked in, so they always match the published docs. Each live
demo becomes the full source of its example component, template and script, as a `vue` code
block. The dev server (`bun run docs:dev`) does not serve the files; run a build and `bun run docs:preview`
to look at them locally.