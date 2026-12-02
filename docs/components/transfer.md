# Transfer

Two lists side by side: the options that are still available on the left and the chosen ones on the right. Use it to pick a subset of a longer list.

```html
<n-transfer v-model="chosen" :options="users" label-prop="name" unique-prop="id" />
```

## Examples

### Basic transfer

See the props, events and slots of [`n-transfer`](#n-transfer)

::: demo transfer/basic
`options` holds all option objects and `v-model` the chosen ones. `label-prop` names the key of the label and `unique-prop` the key of the id. Move items with a double click, or tick them and press an arrow button.
:::

### Labels and placeholders

See the props, events and slots of [`n-transfer`](#n-transfer)

::: demo transfer/labels
`source-label` and `target-label` set the titles of the two lists, `source-placeholder` and `target-placeholder` the placeholders of their search fields. The options here use `name` and `code` as `label-prop` and `unique-prop`.
:::

## n-transfer

A pair of lists that moves option objects into its `v-model` array and back.

The model holds the option objects themselves, not their ids. The left list shows every option whose `unique-prop` is not in the model, the right list shows the model; both are sorted by label. Items move by a double click, by ticking them (the box in a list header ticks all) and pressing the arrow buttons between the lists, or by dragging them across. Each list has a search field that filters by label.

### Props

| Prop                 | Type              | Default           | Description |
| -------------------- | ----------------- | ----------------- | ----------- |
| `v-model`            | `array \| object` | `null`            | The chosen option objects, bound as `modelValue`. |
| `options`            | `array \| object` | `[]`              | All option objects. |
| `label-prop`         | `string`          | `'label'`         | Key (or path) of the label in an option. |
| `unique-prop`        | `string`          | `'id'`            | Key of the unique id in an option. |
| `source-label`       | `string`          | `'Source'`        | Title of the left list. Translated through the pico-js locale. |
| `target-label`       | `string`          | `'Target'`        | Title of the right list. Translated through the pico-js locale. |
| `source-placeholder` | `string`          | `'Search source'` | Placeholder of the left search field. Translated through the pico-js locale. |
| `target-placeholder` | `string`          | `'Search target'` | Placeholder of the right search field. Translated through the pico-js locale. |
| `size`               | `string`          | `null`            | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`               | `string`          | `null`            | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`           | `boolean`         | `false`           | Adds the `n-disabled` class, also inside a disabled `n-form-item`. The stylesheet turns off pointer input on the whole transfer. |
| `load`               | `boolean`         | `false`           | Adds the `n-load` class for a loading state. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `array` | The new array of chosen option objects. |