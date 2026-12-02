# Cascader

A dropdown for picking an item from nested options. Each level opens in a new column next to the previous one, and the model holds the path of values to the picked item.

```html
<n-cascader v-model="path" :options="categories" />
```

## Examples

### Basic cascader

See the props, events and slots of [`n-cascader`](#n-cascader)

::: demo cascader/basic
With the default `trigger="hover"`, hovering an item opens its children and a click picks it. `v-model` holds the path of values to the picked item, and any level can be picked.
:::

### Click trigger

See the props, events and slots of [`n-cascader`](#n-cascader)

::: demo cascader/click
With `trigger="click"` a click opens the children and a double click picks the item.
:::

### Collapsed path

See the props, events and slots of [`n-cascader`](#n-cascader)

::: demo cascader/collapse
`collapse` is the number of path labels the field shows; a longer path is shortened with `collapse-text`. With `collapse-first` switched off, the first label stays and the middle is collapsed.
:::

### Split value

See the props, events and slots of [`n-cascader`](#n-cascader)

::: demo cascader/split-value
`v-model:split-value` binds the value of the picked item alone. The cascader looks it up in `options` and builds the path itself, so the values must be unique across the whole tree.
:::

### Cascader panel

See the props, events and slots of [`n-cascader-panel`](#n-cascader-panel)

::: demo cascader/panel
`n-cascader-panel` shows the columns inline, without the field and the dropdown. It takes the same `options` and `trigger`, and writes the path to `v-model`.
:::

## n-cascader

A dropdown field that opens an `n-cascader-panel` and shows the labels of the picked path.

With `trigger="hover"`, hovering an item opens its children and a click picks it. With `trigger="click"`, a click opens the children and a double click picks the item. Any item can be picked, not only the last level. Picking closes the dropdown and writes the path of values to `v-model` and the last value to `split-value`.

`split-value` also works the other way: bind only `v-model:split-value` and the cascader looks the item up in `options` and builds the path. The field finds the labels by looking up the last value of the path in `options`, so values must be unique across the whole tree. When the path is longer than `collapse`, the field shows `collapse-text` in place of the first items.

### Props

| Prop             | Type              | Default           | Description |
| ---------------- | ----------------- | ----------------- | ----------- |
| `v-model`        | `array \| object` | `null`            | The path of values from the top level to the picked item, bound as `modelValue`. |
| `split-value`    | `string`          | `null`            | The value of the picked item alone. Use with `v-model:split-value`. |
| `options`        | `array \| object` | `[]`              | The nested options as an array. Each item has a value, a label and an optional array of children. An object passes the type check, but the dropdown then shows `empty-text`. |
| `trigger`        | `string`          | `'hover'`         | `hover` or `click`, see above. |
| `label-prop`     | `string`          | `'label'`         | Item key (or path) of the label. |
| `value-prop`     | `string`          | `'value'`         | Item key of the value. |
| `child-prop`     | `string`          | `'children'`      | Item key of the children. |
| `disabled-prop`  | `string`          | `'disabled'`      | Item key that disables an item. |
| `collapse`       | `number`          | `3`               | The number of path labels shown before the rest is collapsed. |
| `collapse-text`  | `string`          | `'...'`           | Label shown for the collapsed part of the path. Translated through the pico-js locale. |
| `collapse-first` | `boolean`         | `true`            | When collapsing, also hide the first label. With `false` the first label stays and the middle is collapsed. |
| `placeholder`    | `string`          | `'Please select'` | Shown while nothing is picked. Translated through the pico-js locale. |
| `clearable`      | `boolean`         | `false`           | Shows a clear button that sets `v-model` to `clear-value`. `split-value` is not reset. |
| `clear-value`    | `string \| number \| boolean` | `null` | The value written to `v-model` when the field is cleared. |
| `empty-text`     | `string`          | `'No items'`      | Shown in the dropdown when `options` is empty. Translated through the pico-js locale. |
| `undefined-text` | `string`          | `'Undefined'`     | Shown for each path value when the path is not found in `options`. Translated through the pico-js locale. |
| `position`       | `string`          | `'bottom-start'`  | Dropdown position: `top`, `bottom`, `left` or `right`, each with `-start`, `-center` or `-end`. |
| `size`           | `string`          | `null`            | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`           | `string`          | `null`            | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`       | `boolean`         | `false`           | Disables the cascader. It is also disabled inside a disabled `n-form-item`. |
| `load`           | `boolean`         | `false`           | Adds the `n-load` class for a loading state. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `array`  | The path of values after an item was picked, or `clear-value` after clearing. |
| `update:splitValue` | `any`    | The value of the picked item. |
| `clear`             | —        | The clear button was clicked. Not listed in `emits`, but an `@clear` listener still receives it. |

## n-cascader-panel

The columns of a cascader without the dropdown field, for use inline.

It behaves like the dropdown of `n-cascader`: the same `trigger` rules apply and picking writes `v-model` and `split-value`. The panel is 170px high and each column 200px wide by default.

### Props

| Prop            | Type              | Default      | Description |
| --------------- | ----------------- | ------------ | ----------- |
| `v-model`       | `array \| object` | `null`       | The path of values to the picked item, bound as `modelValue`. |
| `split-value`   | `string`          | `null`       | The value of the picked item alone. |
| `options`       | `array \| object` | `[]`         | The nested options. |
| `trigger`       | `string`          | `'hover'`    | `hover` or `click`. |
| `label-prop`    | `string`          | `'label'`    | Item key (or path) of the label. |
| `value-prop`    | `string`          | `'value'`    | Item key of the value. |
| `child-prop`    | `string`          | `'children'` | Item key of the children. |
| `disabled-prop` | `string`          | `'disabled'` | Item key that disables an item. |
| `size`          | `string`          | `null`       | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`          | `string`          | `null`       | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`      | `boolean`         | `false`      | Disables the panel. It is also disabled inside a disabled `n-form-item`. |
| `load`          | `boolean`         | `false`      | Adds the `n-load` class for a loading state. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `array` | The path of values after an item was picked. |
| `update:splitValue` | `any`   | The value of the picked item. |