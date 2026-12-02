# Select

A dropdown to pick one value, or several with `multiple`, from a list of options. Typing in the field filters the list.

```html
<n-select v-model="country" :options="{ de: 'Germany', at: 'Austria' }" />
```

## Examples

### Basic select

See the props, events and slots of [`n-select`](#n-select)

::: demo select/basic
`options` takes the choices as `{ value: label }` and `v-model` holds the value of the picked one. Typing in the field filters the list, and `clearable` adds a clear button.
:::

### Multiple select

See the props, events and slots of [`n-select`](#n-select)

::: demo select/multiple
`multiple` keeps an array of values in `v-model` and shows each one as a tag with a × to remove it. With `collapse` only the first tag shows, followed by a count of the rest.
:::

### Creating values

See the props, events and slots of [`n-select`](#n-select)

::: demo select/allow-create
`allow-create` lets Enter add the typed text as a value, even when it is not among the `options`. It is shown here together with `multiple`.
:::

### Options from objects

See the props, events and slots of [`n-select`](#n-select)

::: demo select/objects
`options-value` and `options-label` are paths into `{ $index, $value }`, so a list of objects can name its own value and label fields: here `$value.id` and `$value.name`.
:::

## n-select

A dropdown field that writes the value of the chosen option to its `v-model`.

Options come only from the `options` prop. Every entry becomes `{ $index, $value }` (the key and the value of the object or array), and `options-value` / `options-label` are paths into that, so an array of objects works with `options-value="$value.id"` and `options-label="$value.name"`.

In the open list, Arrow Up / Down move the focus, Enter picks the focused option and Tab closes the list. Without `multiple`, clicking the selected option again clears it, but only when `clearable` is set; the model then becomes `null`, not `clear-value`. With `multiple`, every click adds or removes a value, and the × on a tag removes it. A value in the model that is not among the options is listed with `undefined-text`, or with the value itself when `allow-create` is set.

### Props

| Prop             | Type                          | Default             | Description |
| ---------------- | ----------------------------- | ------------------- | ----------- |
| `v-model`        | `any`                         | `null`              | The selected value, or an array of values with `multiple`. Bound as `modelValue`. |
| `options`        | `object`                      | `undefined`         | The options, as an object (`{ value: label }`) or an array. Arrays work but fail Vue's `Object` type check, which logs a warning in development. |
| `options-value`  | `string`                      | `'$index'`          | Path to the option value inside `{ $index, $value }`. |
| `options-label`  | `string`                      | `'$value'`          | Path to the option label inside `{ $index, $value }`. |
| `multiple`       | `boolean`                     | `false`             | Allows several values; the model is an array. |
| `collapse`       | `boolean`                     | `true`              | With `multiple`, shows only the first selected tag and a count for the rest. |
| `collapse-text`  | `string`                      | `'+:count item\|+:count items'` | Text of the count tag. `:count` is the number of hidden values; singular and plural are separated by `\|`. |
| `allow-create`   | `boolean`                     | `false`             | Enter takes the typed text as the value in place of the focused option, so a value outside the options can be entered. |
| `placeholder`    | `string`                      | `'Please select'`   | Shown while nothing is selected. Translated through the pico-js locale. |
| `clearable`      | `boolean`                     | `false`             | Shows a clear button that sets the model to `clear-value`. |
| `clear-value`    | `string \| number \| boolean` | `null`              | The value written when the select is cleared. |
| `empty-text`     | `string`                      | `'No items'`        | Shown in the dropdown when no option matches. Translated through the pico-js locale. |
| `undefined-text` | `string`                      | `'Undefined'`       | Label for a model value that is not among the options. Translated through the pico-js locale. |
| `position`       | `string`                      | `'bottom-center'`   | Dropdown position: `top`, `bottom`, `left` or `right`, each with `-start`, `-center` or `-end`. |
| `size`           | `string`                      | `null`              | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`           | `string`                      | `null`              | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`       | `boolean`                     | `false`             | Disables the select. It is also disabled inside a disabled `n-form-item`. |
| `load`           | `boolean`                     | `false`             | Adds the `n-load` class for a loading state. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `any`   | The new value, or array of values with `multiple`. |
| `clear`             | —       | The clear button was clicked. Not listed in `emits`, but an `@clear` listener still receives it. |