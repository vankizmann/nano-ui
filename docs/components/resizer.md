# Resizer

A panel with a drag handle on one edge that changes its width. Use it for sidebars and split layouts the user can adjust.

```html
<n-resizer v-model="width" :min-width="120" :max-width="400">
    Sidebar
</n-resizer>
```

## Examples

### Basic resizer

See the props, events and slots of [`n-resizer`](#n-resizer)

::: demo resizer/basic
The handle sits on the right edge and `v-model` holds the width, which changes when the handle is released. `min-width` and `max-width` limit the width, and `disabled` hides the handle.
:::

### Handle on the left

See the props, events and slots of [`n-resizer`](#n-resizer)

::: demo resizer/left
`direction` set to `left` moves the handle to the left edge, for a panel on the right side of a layout.
:::

### Group

See the props, events and slots of [`n-resizer`](#n-resizer)

::: demo resizer/group
Both panels share an entry in `group`, so releasing either handle makes each of them write its current width to its `v-model`. The second panel starts without a width and takes its size from `flex`, until the first release stores its measured width.
:::

## Group synchronization

Resizers whose `group` arrays share an entry are released together: when the user lets go of one handle, every resizer in the group writes its own current width to its `v-model`. Each one keeps its own width; the group does not copy the dragged width to the others.

```html
<div style="display: flex">
    <n-resizer v-model="left" :group="['sidebar']">Panel 1</n-resizer>
    <n-resizer v-model="right" :group="['sidebar']">Panel 2</n-resizer>
    <div>Main content</div>
</div>
```

## n-resizer

A block with a drag handle on its `direction` edge that sets its width.

While the user drags, only the handle moves. The new width, clamped to `min-width` and `max-width`, is written to `v-model` when the pointer is released. With a numeric `v-model` the element gets that width and `flex: 0 0 <width>px`; without one it keeps its natural width, or `flex` when set. `min-width` and `max-width` are also set as inline styles.

### Props

| Prop        | Type      | Default   | Description |
| ----------- | --------- | --------- | ----------- |
| `v-model`   | `number`  | `null`    | The width in pixels, bound as `modelValue`. |
| `width`     | `number`  | `null`    | Reports the measured width through `update:width`. Setting it does not change the element's width. |
| `min-width` | `number`  | `40`      | Smallest width in pixels. |
| `max-width` | `number`  | `null`    | Largest width in pixels. Without it there is no limit. |
| `direction` | `string`  | `'right'` | Edge with the handle: `right` or `left`. |
| `flex`      | `string`  | `''`      | A CSS `flex` value used while `v-model` is empty. |
| `group`     | `array`   | `null`    | Group keys for synchronized release. Without it the resizer is in a group of its own. |
| `disabled`  | `boolean` | `false`   | Hides the handle. It is also disabled inside a disabled `n-form-item`. |
| `type`      | `string`  | `null`    | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. It adds the `n-type-<type>` class, which also applies to the content. The default theme draws the handle grey whatever the type. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `number` | The new width after a drag in this resizer's group ends. |
| `update:width`      | `number` | The measured width, clamped to the limits, whenever the element changes size. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The panel content. |