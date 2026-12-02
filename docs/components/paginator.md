# Paginator

Page controls for a list that is loaded page by page. It shows a page size select, the total count, a page jump select and page buttons, in an order you choose.

```html
<n-paginator v-model:page="page" v-model:limit="limit" :total="total" />
```

## Example

::: demo paginator/basic
:::

## n-paginator

Page buttons, a page size select and a page jump select for paginated data.

The paginator only manages `page` and `limit`; loading the data for the page is up to you. The number of pages is `total / limit`, rounded up. It is recalculated when `page` or `limit` changes, not when only `total` changes.

### Props

| Prop            | Type     | Default                                         | Description |
| --------------- | -------- | ----------------------------------------------- | ----------- |
| `page`          | `number` | `1`                                             | The current page. Use `v-model:page` to keep it in sync. |
| `limit`         | `number` | `100`                                           | Items per page. Use `v-model:limit` to keep it in sync. |
| `limit-options` | `array`  | `[25, 50, 100, 500, 1000, 2500]`                | The choices in the page size select. |
| `total`         | `number` | `0`                                             | Total number of items across all pages. |
| `max-pages`     | `number` | `5`                                             | How many numbered page buttons are shown around the current page. |
| `layout`        | `array`  | `['limit', 'count', 'spacer', 'goto', 'pages']` | The parts to render, in order. See [Layout](#layout). |
| `limit-text`    | `string` | `':count item\|:count items'`                   | Label of each page size option, passed to `Locale.choice` with the option value. |
| `count-text`    | `string` | `'No items\|Total :count item\|Total :count items'` | Text of the `count` part, passed to `Locale.choice` with `total`. |
| `button-props`  | `object` | `null`                                          | Extra props for every page button, such as `{ glass: true }`. |
| `size`          | `string` | `null`                                          | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`          | `string` | `null`                                          | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |

### Layout

| Part      | Description |
| --------- | ----------- |
| `limit`   | A select for the page size, filled from `limit-options`. |
| `count`   | The total count, from `count-text`. |
| `spacer`  | Flexible space that pushes the following parts to the right. |
| `goto`    | A select with every page number to jump to. |
| `pages`   | First, previous, the numbered page buttons, next and last. |
| any other | Renders the slot of that name. |

### Events

| Event          | Payload  | Description |
| -------------- | -------- | ----------- |
| `update:page`  | `number` | The new page, after a page button or the `goto` select. |
| `update:limit` | `number` | The new page size, after the `limit` select. |
| `paginate`     | —        | Declared, but never emitted in the current code. Watch `page` and `limit` instead. |

### Slots

| Slot       | Description |
| ---------- | ----------- |
| `<name>`   | Any name in `layout` that is not a built-in part renders the slot with that name at that position. |