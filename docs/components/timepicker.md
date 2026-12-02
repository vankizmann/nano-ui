# Timepicker

An input that opens columns of hours, minutes and seconds to pick a time. A time can also be typed into the input and confirmed with Enter.

```html
<n-timepicker v-model="time" display-format="HH:mm" />
```

## Examples

### Basic timepicker

See the props, events and slots of [`n-timepicker`](#n-timepicker)

::: demo timepicker/basic
`v-model` holds the picked time as a string in `format`. `size` and `type` set the look, and `clearable` adds a button that resets the value.
:::

### Without seconds

See the props, events and slots of [`n-timepicker`](#n-timepicker)

::: demo timepicker/without-seconds
A `display-format` of `HH:mm` shows the time without seconds in the input and leaves out the seconds column.
:::

### Custom intervals

See the props, events and slots of [`n-timepicker`](#n-timepicker)

::: demo timepicker/intervals
`hours-interval`, `minutes-interval` and `seconds-interval` set the step between the entries of each column.
:::

### Timepicker panel

See the props, events and slots of [`n-timepicker-panel`](#n-timepicker-panel)

::: demo timepicker/panel
`n-timepicker-panel` shows the columns without input and dropdown and writes each click to `v-model`.
:::

## n-timepicker

An input with a dropdown of hour, minute and second columns that writes the picked time to its `v-model`.

Each click in a column writes the full value in `format` right away, so the model holds a date as well; with the default `format` and an empty model that is today's date. `display-format` decides which columns appear: the hours column needs `HH`, the minutes column `mm` and the seconds column `ss`. A typed time is parsed with `display-format` when Enter is pressed; an invalid text is reset.

### Props

| Prop               | Type      | Default                 | Description |
| ------------------ | --------- | ----------------------- | ----------- |
| `v-model`          | `string`  | `null`                  | The picked time as a string in `format`. Bound as `modelValue`. |
| `format`           | `string`  | `'YYYY-MM-DD HH:mm:ss'` | Format of the value written to `v-model`. |
| `display-format`   | `string`  | `'HH:mm:ss'`            | Format of the text in the input. Also picks the columns shown in the dropdown. |
| `hours-interval`   | `number`  | `1`                     | Step between the entries of the hours column. |
| `minutes-interval` | `number`  | `1`                     | Step between the entries of the minutes column. |
| `seconds-interval` | `number`  | `1`                     | Step between the entries of the seconds column. |
| `placeholder`      | `string`  | `'Select time'`         | Placeholder of the input and of the dropdown header. |
| `clearable`        | `boolean` | `false`                 | Shows a button that clears the value. |
| `clear-value`      | `string \| number \| boolean` | `null` | Value written to `v-model` on clear. |
| `position`         | `string`  | `'bottom-start'`        | Position of the dropdown, such as `bottom-start`, `bottom-end` or `top-start`. |
| `icon`             | `string`  | clock icon              | Icon class shown before the input. An empty string hides it. |
| `size`             | `string`  | `null`                  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`             | `string`  | `null`                  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`         | `boolean` | `false`                 | Adds the disabled look, also inside a disabled `n-form-item`. The dropdown still opens and times can still be picked. |
| `load`             | `boolean` | `false`                 | Declared; it only adds an `n-load` class that no style uses. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `string` | The new value after a click in a column or Enter in the input. |
| `clear`             | —        | Fired after the clear button reset the value. |

## n-timepicker-panel

The hour, minute and second columns of `n-timepicker` on their own, without input and dropdown.

The header shows the current value in `display-format`, or the `placeholder` when the model is empty. On mount each column scrolls the selected entry into the middle.

### Props

| Prop               | Type      | Default                 | Description |
| ------------------ | --------- | ----------------------- | ----------- |
| `v-model`          | `string`  | `null`                  | The picked time as a string in `format`. Bound as `modelValue`. |
| `format`           | `string`  | `'YYYY-MM-DD HH:mm:ss'` | Format of the value written to `v-model`. |
| `display-format`   | `string`  | `'HH:mm:ss'`            | Format of the header. Also picks the columns shown. |
| `hours-interval`   | `number`  | `1`                     | Step between the entries of the hours column. |
| `minutes-interval` | `number`  | `1`                     | Step between the entries of the minutes column. |
| `seconds-interval` | `number`  | `1`                     | Step between the entries of the seconds column. |
| `placeholder`      | `string`  | `'Select time'`         | Header text while the model is empty. |
| `size`             | `string`  | `null`                  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`             | `string`  | `null`                  | Colour type. Without it the base type applies. |
| `disabled`         | `boolean` | `false`                 | Adds the `n-disabled` class. Entries stay clickable. |
| `load`             | `boolean` | `false`                 | Declared; it only adds an `n-load` class that no style uses. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `string` | The new value after a click in a column. |