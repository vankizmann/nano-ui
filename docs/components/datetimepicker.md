# Datetimepicker

An input that opens a calendar and time columns side by side to pick a date and a time in one value. The value can also be typed into the input and confirmed with Enter.

```html
<n-datetimepicker v-model="datetime" clearable />
```

## Examples

### Basic datetimepicker

See the props, events and slots of [`n-datetimepicker`](#n-datetimepicker)

::: demo datetimepicker/basic
`v-model` holds the picked date and time as a string in `format`. `placeholder` sets the text of the empty input, and `clearable` adds a button that resets the value.
:::

### Custom display format

See the props, events and slots of [`n-datetimepicker`](#n-datetimepicker)

::: demo datetimepicker/display-format
`display-format` changes the text in the input only; the value in `v-model` stays in `format`.
:::

## n-datetimepicker

An input with a dropdown holding an `n-datepicker-panel` and an `n-timepicker-panel` that write to the same `v-model`.

Both panels write the full value in `format` on every click. A click on a day writes that day at `00:00:00`, so pick the day first and the time after it. The time columns always show hours, minutes and seconds; `display-format` only changes the text in the input. A typed value is parsed with `display-format` when Enter is pressed and clamped to `min-date` and `max-date`; an invalid text is reset. In the calendar, days outside `min-date` and `max-date` are only greyed out and can still be clicked.

### Props

| Prop             | Type      | Default                 | Description |
| ---------------- | --------- | ----------------------- | ----------- |
| `v-model`        | `any`     | `null`                  | The picked date and time as a string in `format`. Bound as `modelValue`. |
| `format`         | `string`  | `'YYYY-MM-DD HH:mm:ss'` | Format of the value written to `v-model`. |
| `display-format` | `string`  | `'YYYY-MM-DD HH:mm:ss'` | Format of the text in the input. Typed text is parsed with it. |
| `min-date`       | `any`     | `null`                  | Earliest date. Typed values are clamped to it; earlier days are greyed out in the calendar. |
| `max-date`       | `any`     | `null`                  | Latest date. Typed values are clamped to it; later days are greyed out in the calendar. |
| `panels`         | `number`  | `1`                     | Number of months shown side by side in the calendar. |
| `placeholder`    | `string`  | `'Select datetime'`     | Placeholder of the input. |
| `clearable`      | `boolean` | `false`                 | Shows a button that clears the value. |
| `clear-value`    | `string \| number \| boolean` | `null` | Value written to `v-model` on clear. |
| `position`       | `string`  | `'bottom-start'`        | Position of the dropdown, such as `bottom-start`, `bottom-end` or `top-start`. |
| `icon`           | `string`  | calendar icon           | Icon class shown before the input. An empty string hides it. |
| `size`           | `string`  | `null`                  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. The panels in the dropdown do not receive it. |
| `type`           | `string`  | `null`                  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`       | `boolean` | `false`                 | Adds the disabled look, also inside a disabled `n-form-item`. The dropdown still opens and values can still be picked. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `string` | The new value after a click in either panel or Enter in the input. |
| `clear`             | —        | Fired after the clear button reset the value. |