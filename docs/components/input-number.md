# Input Number

A field for numbers with minus and plus buttons, `min`/`max` bounds and a display format.

```html
<n-input-number v-model="count" :min="0" :max="100" />
```

## Examples

### Basic input number

See the props, events and slots of [`n-input-number`](#n-input-number)

::: demo input-number/basic
`v-model` holds a number that changes on Enter, on blur and with the minus and plus buttons. `clearable` adds a button that writes `clear-value`, which is `null` by default.
:::

### Format

See the props, events and slots of [`n-input-number`](#n-input-number)

::: demo input-number/format
`format` is the display template in which `:count` stands for the number, and `precision` sets the decimals shown. The model keeps the plain number.
:::

### Range

See the props, events and slots of [`n-input-number`](#n-input-number)

::: demo input-number/range
`min` and `max` bound the value: a typed number outside the range is set to the nearest bound, and the buttons stop there.
:::

## n-input-number

A number input that writes a number to its `v-model`.

Typing does not change the model. The typed text is parsed when you press Enter or leave the field; an empty field leaves the model as it is. The first run of digits, spaces, dots and commas is read as a number in the current locale, so a minus sign is ignored: a negative number cannot be typed, and pressing Enter in or leaving a field that shows one writes it without the sign. The number is rounded to an integer when `precision` is `0`, clamped to `min` and `max`, and written to the model. The field then shows the value with `precision` decimals inside `format`. The minus and plus buttons change the value by 1 and repeat while held. The plus button adds to the current value as it is, so keep the model a number: on an empty or string value it concatenates (`''` becomes `'1'`, then `'11'`). The minus button starts from `min` when the value is not a number. The clear button writes `clear-value` and shows whenever `clearable` is set.

### Props

| Prop            | Type                          | Default                   | Description |
| --------------- | ----------------------------- | ------------------------- | ----------- |
| `v-model`       | `string \| number`            | `''`                      | The current value, bound as `modelValue`. A value that is not numeric shows as an empty field. |
| `min`           | `number`                      | `0`                       | Lowest allowed value. |
| `max`           | `number`                      | `Number.MAX_SAFE_INTEGER` | Highest allowed value. |
| `precision`     | `number`                      | `0`                       | Number of decimals shown. With `0`, typed values are rounded to integers. |
| `format`        | `string`                      | `':count'`                | Display template; `:count` is replaced by the formatted number, for example `'$:count'`. |
| `step-size`     | `number`                      | `1`                       | How much the buttons add or subtract. |
| `placeholder`   | `string`                      | `''`                      | Placeholder text. |
| `type`          | `string`                      | `null`                    | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of an ancestor applies. |
| `size`          | `string`                      | `null`                    | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of an ancestor applies. |
| `disabled`      | `boolean`                     | `false`                   | Disables the field. It is also disabled inside a disabled `n-form-item`. |
| `load`          | `boolean`                     | `false`                   | Adds the `n-load` class for a loading state. |
| `clearable`     | `boolean`                     | `false`                   | Shows a button that resets the value. |
| `clear-value`   | `string \| number \| boolean` | `null`                    | Value written by the clear button. |
| `icon`          | `string`                      | `''`                      | Declared, but not rendered by the component in the current code. |
| `icon-position` | `string`                      | `'before'`                | Declared; only adds a class when `icon` is set. |
| `icon-disabled` | `boolean`                     | `false`                   | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload         | Description |
| ------------------- | --------------- | ----------- |
| `update:modelValue` | `number`        | The new value after Enter, blur, a button press or clear. |
| `input`             | `InputEvent`    | The native input event while typing. The model does not change yet. |
| `keydown`           | `KeyboardEvent` | Key pressed in the field. |
| `keyup`             | `KeyboardEvent` | Key released in the field. |
| `focus`             | `FocusEvent`    | The field gained focus. |
| `blur`              | `FocusEvent`    | The field lost focus. |
| `clear`             | none            | The clear button was clicked, after the value was reset. |