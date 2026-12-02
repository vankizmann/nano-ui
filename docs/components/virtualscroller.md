# Virtualscroller

A scroll area that renders only the rows near the viewport, so lists with thousands of items stay fast. Every row has the same fixed height.

```html
<n-virtualbar :items="items" :item-height="40" style="height: 300px;">
    <template #default="{ value, index }">
        <div>{{ index }}: {{ value.name }}</div>
    </template>
</n-virtualbar>
```

## Example

::: demo virtualscroller/basic
:::

## n-virtualbar

A scrollbar that renders only the visible part of a fixed-height list or grid.

Below `threshold` items every row is rendered. Above it, only the rows within about 400px above and below the viewport are rendered, plus the first and the last row; the inner element gets the full height so the scrollbar is correct. In `grid` mode the items flow into rows of `floor(width / item-width)` items each. The rows are absolutely positioned, so give the virtualbar or its parent a height.

### Props

| Prop            | Type      | Default                   | Description |
| --------------- | --------- | ------------------------- | ----------- |
| `items`         | `array`   | `[]`                      | The items to render. Each one is passed to the default slot. |
| `item-height`   | `number`  | `34`                      | Height of a row in pixels. Every row must have this height. |
| `item-width`    | `number`  | `120`                     | Width of an item in `grid` mode. |
| `grid`          | `boolean` | `false`                   | Lays out the items in a grid instead of a list. |
| `threshold`     | `number`  | `101`                     | Up to this many items everything is rendered. `0` always virtualises. |
| `overflow-x`    | `boolean` | `true`                    | Allows horizontal scrolling. |
| `overflow-y`    | `boolean` | `true`                    | Allows vertical scrolling. |
| `scroll-portal` | `boolean` | `false`                   | Passed to the scrollbar handler as its `scrollPortal` option. |
| `wrap-class`    | `string`  | `':bem__wrap'`            | Class of the inner wrapper; `:bem` becomes `n-scrollbar`. |
| `empty-text`    | `string`  | `'No items'`              | Text shown when `items` is empty. Translated with `Locale.trans`. |
| `empty-props`   | `object`  | `{ inline: false }`       | Props for the `n-empty-icon` shown when `items` is empty. |

### Events

| Event    | Payload  | Description |
| -------- | -------- | ----------- |
| `ready`  | `object` | The scrollbar is set up. The payload is the component's controller. |
| `scroll` | —        | Declared, but never emitted in the current code. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | One item. Scope: `{ value, index }`, the item and its position in `items`. In `grid` mode `index` is the row number plus the column, not the position in `items`. |

### Methods

| Method            | Description |
| ----------------- | ----------- |
| `scrollTo(index)` | Scrolls until the item at `index` is in view. A negative index counts from the end. |