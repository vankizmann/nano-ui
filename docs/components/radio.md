# Radio

Radio buttons pick one value out of a few. Every `n-radio` sits inside an `n-radio-group`, which holds the selected value.

```html
<n-radio-group v-model="plan">
    <n-radio value="free">Free</n-radio>
    <n-radio value="pro">Pro</n-radio>
</n-radio-group>
```

## Examples

### Basic radio

See the props, events and slots of [`n-radio-group`](#n-radio-group) and [`n-radio`](#n-radio)

::: demo radio/basic
`n-radio-group` holds the selected `value` in `v-model`. `align` puts the radios side by side or below each other, and `size` and `type` on the group reach every radio. `disabled` is set on each radio here, so they get the disabled look.
:::

### Button view

See the props, events and slots of [`n-radio-group`](#n-radio-group) and [`n-radio`](#n-radio)

::: demo radio/button
`view="button"` on the group shows every radio as a bordered box.
:::

## n-radio-group

A container that holds the selected value for the `n-radio` elements inside it.

Clicking a radio writes its `value` to the group's `v-model`. Clicking the radio that is already selected writes the same value again; a radio group cannot be cleared by clicking. `size` and `type` are set as classes on the group, so radios without their own `size` or `type` take them over. `disabled` blocks clicks on every radio in the group, but the radios do not get the disabled look.

### Props

| Prop       | Type                          | Default        | Description |
| ---------- | ----------------------------- | -------------- | ----------- |
| `v-model`  | `string \| number \| boolean` | `''`           | The selected value, bound as `modelValue`. |
| `align`    | `string`                      | `'horizontal'` | `horizontal` or `vertical`. |
| `view`     | `string`                      | `'checkbox'`   | Look of every radio in the group: `checkbox` (round dot) or `button` (bordered box). |
| `size`     | `string`                      | `null`         | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`     | `string`                      | `null`         | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled` | `boolean`                     | `false`        | Blocks clicks on all radios. It is also disabled inside a disabled `n-form-item`. |

### Events

| Event               | Payload                       | Description |
| ------------------- | ----------------------------- | ----------- |
| `update:modelValue` | `string \| number \| boolean` | The value of the clicked radio. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-radio` elements. |

## n-radio

A single option inside an `n-radio-group`.

An `n-radio` outside an `n-radio-group` throws `NRadioGroup is required in radio!`. It is shown as selected when its `value` is strictly equal (`===`) to the group's `v-model`.

### Props

| Prop       | Type                          | Default       | Description |
| ---------- | ----------------------------- | ------------- | ----------- |
| `value`    | `string \| number \| boolean` | `'undefined'` | The value written to the group when the radio is clicked. The default is the string `'undefined'`, so always set it. |
| `size`     | `string`                      | `null`        | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of the group or the base size applies. |
| `type`     | `string`                      | `null`        | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of the group or the base type applies. |
| `disabled` | `boolean`                     | `false`       | Disables the radio. It is also disabled inside a disabled `n-form-item`. |
| `view`     | `string`                      | `'checkbox'`  | Declared, but the `view` of the group always wins, so it has no effect. |

The component also declares an `update:modelValue` event, but never emits it; listen on the group instead.

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The label next to the radio. Clicking the label selects the radio too. |

### Methods

| Method    | Description |
| --------- | ----------- |
| `apply()` | Does the same as a click: writes the `value` of the radio to the group. |