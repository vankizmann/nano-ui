# Textarea

A multi-line text field. It can grow with its content up to a maximum number of rows and can limit the length of the text.

```html
<n-textarea v-model="message" :auto-rows="true" />
```

## Examples

### Basic textarea

See the props, events and slots of [`n-textarea`](#n-textarea)

::: demo textarea/basic
`v-model` holds the text. `size` sets the font size and padding, `type` the colour, and `disabled` locks the field.
:::

### Auto rows

See the props, events and slots of [`n-textarea`](#n-textarea)

::: demo textarea/auto-rows
The textarea starts with `min-rows` rows. With `auto-rows` it gets one row per line of the value, up to `max-rows`; longer text scrolls.
:::

### Max length

See the props, events and slots of [`n-textarea`](#n-textarea)

::: demo textarea/max-length
`max-length` sets the `maxlength` attribute, so the browser stops the input at that number of characters. `0` removes the limit.
:::

## n-textarea

A `<textarea>` bound to `v-model`.

The textarea starts with `min-rows` rows. With `auto-rows` it grows by one row per line break in the value, up to `max-rows`; it never gets fewer rows than `min-rows`. Attributes that are not props go to the inner `<textarea>`; `style` goes to the wrapper and `class` is dropped.

### Props

| Prop          | Type               | Default | Description |
| ------------- | ------------------ | ------- | ----------- |
| `v-model`     | `string \| number` | `''`    | The current value, bound as `modelValue`. |
| `placeholder` | `string`           | `''`    | Placeholder text. |
| `auto-rows`   | `boolean`          | `false` | Grows the textarea with the number of lines. |
| `min-rows`    | `number`           | `3`     | Starting number of rows, and the minimum with `auto-rows`. |
| `max-rows`    | `number`           | `6`     | Maximum number of rows with `auto-rows`. |
| `max-length`  | `number`           | `null`  | Maximum number of characters, set as the `maxlength` attribute. `null` or `0` means no limit. |
| `type`        | `string`           | `null`  | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of an ancestor applies. |
| `size`        | `string`           | `null`  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of an ancestor applies. |
| `disabled`    | `boolean`          | `false` | Disables the textarea. It is also disabled inside a disabled `n-form-item`. |
| `load`        | `boolean`          | `false` | Adds the `n-load` class for a loading state. |

### Events

| Event               | Payload         | Description |
| ------------------- | --------------- | ----------- |
| `update:modelValue` | `string`        | The new value after each input. |
| `input`             | `InputEvent`    | The native input event. |
| `keydown`           | `KeyboardEvent` | Key pressed in the textarea. |
| `keyup`             | `KeyboardEvent` | Key released in the textarea. |
| `focus`             | `FocusEvent`    | The textarea gained focus. |
| `blur`              | `FocusEvent`    | The textarea lost focus. |