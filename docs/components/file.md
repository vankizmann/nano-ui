# File

A file field: a button opens the browser's file dialog, and a read-only input next to it shows the chosen file name, or the number of files with `multiple`.

```html
<n-input-file v-model="file" />
```

## Examples

### Single file

See the props, events and slots of [`n-input-file`](#n-input-file)

::: demo file/basic
The button opens the file dialog, the field shows the name of the picked file and `v-model` holds the `File`. `glass` is passed on to the button.
:::

### Multiple files

See the props, events and slots of [`n-input-file`](#n-input-file)

::: demo file/multiple
`multiple` lets the dialog pick several files. `v-model` is then an array of `File` objects, and the field shows their number in the format of `count-text`.
:::

## n-input-file

A file picker that writes the chosen `File`, or an array of `File` objects with `multiple`, to its `v-model`.

The model only changes when the user picks at least one file; cancelling the dialog keeps the old value. The component sets `inheritAttrs: false` and passes only the `style` attribute to its root element, so a `class` or other attributes on `n-input-file` are dropped.

### Props

| Prop          | Type      | Default                    | Description |
| ------------- | --------- | -------------------------- | ----------- |
| `v-model`     | `any`     | `null`                     | The chosen `File`, or an array of `File` objects with `multiple`. Bound as `modelValue`. |
| `multiple`    | `boolean` | `false`                    | Lets the user pick several files. |
| `button-text` | `string`  | `'Select file'`            | Label of the button. Translated through the pico-js locale. |
| `count-text`  | `string`  | `':count File\|:count Files'` | Text shown in the input with `multiple`. `:count` is the number of files; singular and plural are separated by `\|`. |
| `glass`       | `boolean` | `true`                     | Passed to the inner `n-button` as its `glass` prop. |
| `size`        | `string`  | `null`                     | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`        | `string`  | `null`                     | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`    | `boolean` | `false`                    | Disables the field. It is also disabled inside a disabled `n-form-item`. |
| `placeholder` | `string`  | `''`                       | Declared, but not read by the component in the current code. |
| `icon`        | `string`  | `''`                       | Declared, but not read by the component in the current code. |
| `clearable`   | `boolean` | `false`                    | Declared, but there is no clear button in the current code; it only adds the `n-clearable` class. |
| `clear-value` | `string \| number \| boolean` | `null`     | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload            | Description |
| ------------------- | ------------------ | ----------- |
| `update:modelValue` | `File \| File[]`   | The picked file, or the array of picked files with `multiple`. |