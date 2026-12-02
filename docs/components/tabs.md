# Tabs

A set of panels that share one space, with a header row to switch between them. Each panel is an `n-tabs-item` inside `n-tabs`.

```html
<n-tabs v-model="tab">
    <n-tabs-item name="general" label="General">...</n-tabs-item>
    <n-tabs-item name="advanced" label="Advanced">...</n-tabs-item>
</n-tabs>
```

## Examples

### Basic tabs

See the props, events and slots of [`n-tabs`](#n-tabs) and [`n-tabs-item`](#n-tabs-item)

::: demo tabs/basic
`v-model` holds the `name` of the active `n-tabs-item`, and `label` and `icon` fill its header. `size` and `type` are set on `n-tabs`.
:::

### Float

See the props, events and slots of [`n-tabs`](#n-tabs) and [`n-tabs-item`](#n-tabs-item)

::: demo tabs/float
`float` lays the header row over the panel and hides the active indicator. Set it from the start, as the tabs do not adjust when it changes later.
:::

### Lazy and keep

See the props and slots of [`n-tabs-item`](#n-tabs-item) and [`n-tabs`](#n-tabs)

::: demo tabs/lazy-keep
With `lazy` only the active panel is rendered, so the text typed into a panel is gone after a switch. `keep` leaves a panel rendered, but hidden, once it has been shown, and without `lazy` all panels are rendered from the start. Both are set on each `n-tabs-item` here, as an item reads the defaults of `n-tabs` only when it is created.
:::

### Counter

::: demo tabs/count
`show-count` adds a counter after the label, and `count` sets what it counts: the items of an array or object, or the characters of a string. `null` shows 0.
:::

## n-tabs

The container that draws the header row and shows the active `n-tabs-item`.

The header row only appears when there are at least two items. A tab switches on pointer down, not on click. When `v-model` names no existing item, the first item is shown, but the model is not updated. The `scrollbar`, `lazy` and `keep` props are defaults for every item that does not set its own; an item reads them once when it is created, so changing them later does not reach existing items.

### Props

| Prop        | Type      | Default     | Description |
| ----------- | --------- | ----------- | ----------- |
| `v-model`   | `string`  | `'default'` | The `name` of the active item, bound as `modelValue`. |
| `float`     | `boolean` | `false`     | Lays the header row over the panel, which gets a top margin of the header height, and hides the active indicator. Set it before the first render; the scrollbar and the indicator do not adjust when it changes later. |
| `scrollbar` | `boolean` | `true`      | Wraps each panel in an `n-scrollbar`. |
| `lazy`      | `boolean` | `true`      | Renders only the active panel. When `false`, all panels render and the inactive ones are hidden. |
| `keep`      | `boolean` | `false`     | Keeps a panel rendered, but hidden, after it has been shown once. Only matters with `lazy`. |
| `drag-open` | `boolean` | `false`     | Switches to a tab when something is dragged over its header. |
| `load`      | `boolean` | `false`     | Shows the loading overlay. |
| `size`      | `string`  | `null`      | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`      | `string`  | `null`      | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `string` | The `name` of the tab the user switched to. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-tabs-item` elements. |

## n-tabs-item

One panel of an `n-tabs`, with its header label and icon.

Headers are ordered by `sort`. An item with an empty `name` is never shown. The `scrollbar`, `lazy` and `keep` props take the value of the parent `n-tabs` when left at `null`; that value is read once when the item is created.

### Props

| Prop         | Type               | Default     | Description |
| ------------ | ------------------ | ----------- | ----------- |
| `name`       | `string`           | `'default'` | Identifies the item; `v-model` of `n-tabs` holds it. |
| `label`      | `string`           | `null`      | Text in the header. |
| `icon`       | `string`           | `null`      | Icon classes in the header, such as `fa fa-home`. |
| `show-count` | `boolean`          | `false`     | Shows a counter after the label. |
| `count`      | `any`              | `null`      | What the counter counts: the items of an array or object, or the characters of anything else; `null` counts as 0. |
| `sort`       | `number \| string` | `null`      | Position of the header among the items. |
| `scrollbar`  | `boolean`          | `null`      | Wraps the panel in an `n-scrollbar`. |
| `lazy`       | `boolean`          | `null`      | Renders the panel only while it is active. |
| `keep`       | `boolean`          | `null`      | Keeps the panel rendered, but hidden, after it has been shown once. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The panel content. |