# Slider

A track with a handle to pick a number by dragging. With `range` it has two handles for a start and an end value, and with an array of `steps` it snaps to fixed values.

```html
<n-slider v-model="volume" :steps="5" />
```

## Examples

### Basic slider

See the props, events and slots of [`n-slider`](#n-slider)

::: demo slider/basic
Without further props the slider picks a whole number from `0` to `100`. The `v-model` is written when the handle is released.
:::

### Steps

See the props, events and slots of [`n-slider`](#n-slider)

::: demo slider/steps
A number in `steps` makes the handle snap to multiples of it, here to every tenth value.
:::

### Range

See the props, events and slots of [`n-slider`](#n-slider)

::: demo slider/range
`range` shows two handles and writes a `[start, end]` pair to the `v-model`. The handles cannot pass each other.
:::

### Custom steps and labels

See the props, events and slots of [`n-slider`](#n-slider)

::: demo slider/labels
An array in `steps` limits the slider to its entries. `labels` gives each entry, by position, the text of the tooltip shown while hovering the handle.
:::

## n-slider

A draggable slider that writes a number, or a `[start, end]` pair in `range` mode, to its `v-model`.

The value is written once, when the handle is released. Hovering a handle shows its value, or its label from `labels`, as a tooltip. In `range` mode the handles cannot pass each other. The handles are placed from `v-model` when the slider mounts; later changes to `v-model` from outside do not move them. Without a value the single handle starts at the maximum.

With a number in `steps`, the handle snaps to multiples of it, measured as a percentage of the track; this only matches the value range when `min` is `0` and `max` is `100`. With an array in `steps`, the handle snaps to its entries, and `min` and `max` are replaced by the first and last entry.

### Props

| Prop       | Type                         | Default | Description |
| ---------- | ---------------------------- | ------- | ----------- |
| `v-model`  | `string \| number \| array`  | `null`  | The value, or `[start, end]` in `range` mode. Bound as `modelValue`. |
| `range`    | `boolean`                    | `false` | Shows two handles for a start and an end value. |
| `steps`    | `number \| array`            | `1`     | Step size, or the list of allowed values. |
| `labels`   | `array`                      | `[]`    | Tooltip texts for the entries of an array in `steps`, by position. |
| `min`      | `number`                     | `0`     | Lowest value when `steps` is a number. |
| `max`      | `number`                     | `100`   | Highest value when `steps` is a number. |
| `size`     | `string`                     | `null`  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`     | `string`                     | `null`  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled` | `boolean`                    | `false` | Greys out the slider, also inside a disabled `n-form-item`. The stylesheet turns off pointer input on it, so the handles cannot be dragged. |

### Events

| Event               | Payload           | Description |
| ------------------- | ----------------- | ----------- |
| `update:modelValue` | `number \| array` | The new value after a handle is released. |