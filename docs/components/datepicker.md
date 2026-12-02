# Datepicker

An input that opens a calendar to pick a single date or a date range. Dates can also be typed into the input and confirmed with Enter.

```html
<n-datepicker v-model="date" clearable />
```

## Examples

### Basic datepicker

See the props, events and slots of [`n-datepicker`](#n-datepicker)

::: demo datepicker/basic
`v-model` holds the picked date as a string in `format`. `size` and `type` set the look, and `clearable` adds a button that resets the value.
:::

### Date range

See the props, events and slots of [`n-datepicker`](#n-datepicker)

::: demo datepicker/range
`range` shows a start and an end input and writes the two dates to `v-model:arrive` and `v-model:depart`. `panels` shows two months side by side.
:::

### Datepicker panel

See the props, events and slots of [`n-datepicker-panel`](#n-datepicker-panel)

::: demo datepicker/panel
`n-datepicker-panel` shows the calendar without input and dropdown and writes the clicked day to `v-model`.
:::

## n-datepicker

An input with a calendar dropdown that writes a date, or a start and end date, to its models.

Picking a day writes it in `format` to `v-model`. In `range` mode the first click marks the start and the second click the end; then `arrive`, `depart` and `v-model` (as `[arrive, depart]`) are written, in that order. The start and end are swapped when the end lies before the start. In `range` mode the shown dates are read from `v-model` only: when it is not an array, initial `arrive` and `depart` values are not displayed, so pass an array to `v-model` to preset a range.

A typed date is parsed with `display-format` when Enter is pressed and clamped to `min-date` and `max-date`; an invalid text is reset. In the calendar, days outside `min-date` and `max-date` are only greyed out and can still be clicked.

### Props

| Prop                 | Type              | Default                 | Description |
| -------------------- | ----------------- | ----------------------- | ----------- |
| `v-model`            | `array \| string` | `null`                  | The picked date as a string in `format`, or `[arrive, depart]` in `range` mode. Bound as `modelValue`. |
| `v-model:arrive`     | `string`          | `null`                  | The start date in `range` mode. |
| `v-model:depart`     | `string`          | `null`                  | The end date in `range` mode. |
| `range`              | `boolean`         | `false`                 | Picks a start and an end date instead of a single date. |
| `format`             | `string`          | `'YYYY-MM-DD HH:mm:ss'` | Format of the values written to the models. |
| `display-format`     | `string`          | `'YYYY-MM-DD'`          | Format of the text in the input. Typed text is parsed with it. |
| `min-date`           | `any`             | `null`                  | Earliest date. Typed dates are clamped to it; earlier days are greyed out in the calendar. |
| `max-date`           | `any`             | `null`                  | Latest date. Typed dates are clamped to it; later days are greyed out in the calendar. |
| `panels`             | `number`          | `1`                     | Number of months shown side by side in the calendar. |
| `placeholder`        | `string`          | `'Select date'`         | Placeholder of the input. |
| `placeholder-arrive` | `string`          | `'Start date'`          | Placeholder of the start input in `range` mode. |
| `placeholder-depart` | `string`          | `'End date'`            | Placeholder of the end input in `range` mode. |
| `range-seperator`    | `string`          | `'-'`                   | Text between the start and end input in `range` mode. Note the spelling. |
| `clearable`          | `boolean`         | `false`                 | Shows a button that clears the value. |
| `clear-value`        | `string \| number \| boolean` | `null`      | Value written to `v-model` on clear in single mode. |
| `clear-arrive`       | `any`             | `null`                  | Value written to `arrive` on clear in `range` mode. |
| `clear-depart`       | `any`             | `null`                  | Value written to `depart` on clear in `range` mode. |
| `position`           | `string`          | `'bottom-start'`        | Position of the dropdown, such as `bottom-start`, `bottom-end` or `top-start`. |
| `icon`               | `string`          | calendar icon           | Icon class shown before the input. An empty string hides it. |
| `size`               | `string`          | `null`                  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`               | `string`          | `null`                  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`           | `boolean`         | `false`                 | Adds the disabled look, also inside a disabled `n-form-item`. The dropdown still opens and dates can still be picked. |
| `load`               | `boolean`         | `false`                 | Declared; it only adds an `n-load` class that no style uses. |

### Events

| Event               | Payload           | Description |
| ------------------- | ----------------- | ----------- |
| `update:modelValue` | `string \| array` | The picked date, or `[arrive, depart]` in `range` mode. |
| `update:arrive`     | `string`          | The start date in `range` mode. |
| `update:depart`     | `string`          | The end date in `range` mode. |
| `clear`             | —                 | Fired after the clear button reset the value. |

## n-datepicker-panel

The calendar of `n-datepicker` on its own, without input and dropdown.

The header shows the month and year. Clicking the month switches to a month grid, clicking the year to a year grid; picking an entry returns to the days. The arrow buttons page by one month, one year or ten years, depending on the grid. A revert button appears when the selected date is not in view and jumps back to it. Below the month and year grid a `Go back` button is shown, but it has no handler: use the revert button or pick an entry to return to the days.

### Props

| Prop             | Type              | Default                 | Description |
| ---------------- | ----------------- | ----------------------- | ----------- |
| `v-model`        | `array \| string` | `null`                  | The picked date, or `[arrive, depart]` in `range` mode. Bound as `modelValue`. |
| `v-model:arrive` | `string`          | `null`                  | The start date in `range` mode. |
| `v-model:depart` | `string`          | `null`                  | The end date in `range` mode. |
| `range`          | `boolean`         | `false`                 | Picks a start and an end date instead of a single date. |
| `format`         | `string`          | `'YYYY-MM-DD HH:mm:ss'` | Format of the values written to the models. |
| `min-date`       | `any`             | `null`                  | Days before it are greyed out, but stay clickable. |
| `max-date`       | `any`             | `null`                  | Days after it are greyed out, but stay clickable. |
| `panels`         | `number`          | `1`                     | Number of months shown side by side. |
| `clear-arrive`   | `any`             | `null`                  | Declared, but only used by `n-datepicker`. |
| `clear-depart`   | `any`             | `null`                  | Declared, but only used by `n-datepicker`. |
| `size`           | `string`          | `null`                  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`           | `string`          | `null`                  | Colour type. Without it the base type applies. |
| `disabled`       | `boolean`         | `false`                 | Adds the `n-disabled` class. Days stay clickable. |
| `load`           | `boolean`         | `false`                 | Declared; it only adds an `n-load` class that no style uses. |

### Events

| Event               | Payload           | Description |
| ------------------- | ----------------- | ----------- |
| `update:modelValue` | `string \| array` | The picked date, or `[arrive, depart]` once a range is complete. |
| `update:arrive`     | `string`          | The start date once a range is complete. |
| `update:depart`     | `string`          | The end date once a range is complete. |