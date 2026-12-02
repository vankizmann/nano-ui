# Switch

A toggle between two values. By default it switches between `true` and `false`, but any pair of values works, such as `'yes'` and `'no'`.

```html
<n-switch v-model="enabled">Notifications</n-switch>
```

## Examples

### Basic switch

See the props, events and slots of [`n-switch`](#n-switch)

::: demo switch/basic
`v-model` holds `true` or `false`. `size` sets the height, and `on-type` and `off-type` pick the colour type for each state.
:::

### Types

See the props, events and slots of [`n-switch`](#n-switch)

::: demo switch/types
`on-type` sets the colour type a switch has while it is on. While off, every switch here takes the `off-type`.
:::

### Custom values

See the props, events and slots of [`n-switch`](#n-switch)

::: demo switch/custom-values
`on-value` and `off-value` replace `true` and `false`, so the model switches between the strings `'yes'` and `'no'`.
:::

## n-switch

A toggle that writes `on-value` or `off-value` to its `v-model`.

When the switch mounts with a value that is neither `on-value` nor `off-value`, it sets the model to `off-value` right away, without emitting `update:modelValue`. Clicking always toggles: from `on-value` to `off-value`, and from anything else to `on-value`.

### Props

| Prop          | Type                                   | Default     | Description |
| ------------- | -------------------------------------- | ----------- | ----------- |
| `v-model`     | `number \| boolean \| string \| object` | `false`     | The current value, bound as `modelValue`. |
| `on-value`    | `number \| boolean \| string \| object` | `true`      | Value written when the switch is turned on. |
| `off-value`   | `number \| boolean \| string \| object` | `false`     | Value written when the switch is turned off. |
| `on-type`     | `string`                               | `null`      | Colour type while on: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the switch uses the theme's base colour. |
| `off-type`    | `string`                               | `'default'` | Colour type while off. |
| `size`        | `string`                               | `null`      | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `disabled`    | `boolean`                              | `false`     | Disables the switch. It is also disabled inside a disabled `n-form-item`. |
| `inline`      | `boolean`                              | `true`      | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `any`   | The new value after a click. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The label next to the switch. Clicking the label toggles too. |