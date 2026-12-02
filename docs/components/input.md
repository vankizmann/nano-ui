# Input

A single-line text field with an optional icon button, a label and a clear button.

```html
<n-input v-model="name" placeholder="Enter text" />
```

## Examples

### Basic input

See the props, events and slots of [`n-input`](#n-input)

::: demo input/basic
`v-model` holds the text and changes on every keystroke. `size` sets the height and `type` the colour type.
:::

### Icon

See the props, events and slots of [`n-input`](#n-input)

::: demo input/icon
`icon` adds an icon button before the field, or after it with `icon-position`. Pressing the button focuses the field and emits `button-click`.
:::

### Label

See the props, events and slots of [`n-input`](#n-input)

::: demo input/label
`label` shows a text beside the field, before or after it depending on `label-position`. Pressing the label focuses the field.
:::

### Clearable

See the props, events and slots of [`n-input`](#n-input)

::: demo input/clearable
`clearable` shows a clear button while the field has a value. The button writes `clear-value` to the model, which is `null` by default.
:::

### Native type

See the props, events and slots of [`n-input`](#n-input)

::: demo input/native-type
`native-type` sets the `type` attribute of the inner `<input>`, here for a password field. The model stays a string, also with `number`.
:::

## n-input

A text input bound to `v-model`.

The model is updated on every keystroke with the string from the field, also when `native-type` is `number`. Attributes that are not props, such as `name`, `maxlength` or `autocomplete`, go to the inner `<input>`; `style` goes to the wrapper and `class` is dropped. The icon sits in a button area: pressing it focuses the field and emits `button-click`. The clear button shows when `clearable` is set and the value is not empty.

### Props

| Prop             | Type               | Default    | Description |
| ---------------- | ------------------ | ---------- | ----------- |
| `v-model`        | `string \| number` | `''`       | The current value, bound as `modelValue`. |
| `native-type`    | `string`           | `'text'`   | The `type` attribute of the inner `<input>`, such as `text`, `password` or `email`. |
| `placeholder`    | `string`           | `''`       | Placeholder text. |
| `type`           | `string`           | `null`     | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of an ancestor applies. |
| `size`           | `string`           | `null`     | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of an ancestor applies. |
| `disabled`       | `boolean`          | `false`    | Disables the input. It is also disabled inside a disabled `n-form-item`. |
| `load`           | `boolean`          | `false`    | Adds the `n-load` class for a loading state. |
| `icon`           | `string`           | `''`       | Icon class for the button area, such as `fa fa-search`. |
| `icon-position`  | `string`           | `'before'` | `before` or `after` the field. |
| `icon-disabled`  | `boolean`          | `false`    | Declared, but not read by the component in the current code. |
| `label`          | `string`           | `null`     | Text shown beside the field. Pressing it focuses the field. |
| `label-position` | `string`           | `'before'` | `before` or `after` the field. |
| `clearable`      | `boolean`          | `false`    | Shows a button that resets the value. |
| `clear-value`    | `string \| number \| boolean` | `null` | Value written by the clear button. |

### Events

| Event               | Payload         | Description |
| ------------------- | --------------- | ----------- |
| `update:modelValue` | `string`        | The new value after each input. |
| `input`             | `InputEvent`    | The native input event. |
| `keydown`           | `KeyboardEvent` | Key pressed in the field. |
| `keyup`             | `KeyboardEvent` | Key released in the field. |
| `focus`             | `FocusEvent`    | The field gained focus. |
| `blur`              | `FocusEvent`    | The field lost focus. |
| `button-click`      | `PointerEvent`  | Press on the icon button. |
| `button-dblclick`   | `MouseEvent`    | Double click on the icon button. |
| `clear`             | none            | The clear button was clicked, after the value was reset. |