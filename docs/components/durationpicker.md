# Durationpicker

An input for a duration in seconds. It offers a list of common durations and also accepts typed text such as `2 Hours 30 Minutes`.

```html
<n-durationpicker v-model="seconds" />
```

## Examples

### Basic durationpicker

See the props, events and slots of [`n-durationpicker`](#n-durationpicker)

::: demo durationpicker/basic
The `v-model` holds the duration in seconds. Pick one of the default durations from the dropdown, or type a text such as `2 Hours 30 Minutes` and press Enter. `clearable` adds a button that resets the value.
:::

### Custom options

See the props, events and slots of [`n-durationpicker`](#n-durationpicker)

::: demo durationpicker/options
`options` replaces the default list with your own durations, given in seconds.
:::

### Custom texts

See the props, events and slots of [`n-durationpicker`](#n-durationpicker)

::: demo durationpicker/texts
`dates`, `hours`, `minutes` and `seconds` set the singular and plural text of each unit, here in German. The same texts are used to read typed input, so `2 Stunden 30 Minuten` followed by Enter gives `9000`.
:::

## n-durationpicker

An input with a dropdown of durations that writes the picked duration in seconds to its `v-model`.

The input shows the value as text built from `dates`, `hours`, `minutes` and `seconds`, skipping parts that are zero. Typed text is matched against the same patterns when Enter is pressed and turned into seconds. The arrow keys move the highlight in the list; Enter without changed text picks the highlighted option. Negative values are shown without their sign.

### Props

| Prop            | Type             | Default                           | Description |
| --------------- | ---------------- | --------------------------------- | ----------- |
| `v-model`       | `any`            | `null`                            | The duration in seconds. Bound as `modelValue`. |
| `options`       | `array \| object` | 21 durations from 5 minutes to 7 days | Durations in seconds offered in the dropdown. Pass an array: the dropdown reads its `length`, so an object shows the `empty-text` instead. |
| `dates`         | `string`         | `':count Day\|:count Days'`       | Singular and plural text for days. `:count` is replaced with the number and also marks where typed text holds the number. |
| `hours`         | `string`         | `':count Hour\|:count Hours'`     | Singular and plural text for hours. |
| `minutes`       | `string`         | `':count Minute\|:count Minutes'` | Singular and plural text for minutes. |
| `seconds`       | `string`         | `':count Second\|:count Seconds'` | Singular and plural text for seconds. |
| `placeholder`   | `string`         | `'Select duration'`               | Placeholder of the input. |
| `empty-text`    | `string`         | `'No items'`                      | Text shown in the dropdown when `options` is empty. Translated through `Locale`. |
| `clearable`     | `boolean`        | `false`                           | Shows a button that clears the value. |
| `clear-value`   | `string \| number \| boolean` | `null`               | Value written to `v-model` on clear. |
| `position`      | `string`         | `'bottom-start'`                  | Position of the dropdown, such as `bottom-start`, `bottom-end` or `top-start`. |
| `icon`          | `string`         | duration icon                     | Icon class shown before the input. An empty string hides it. |
| `size`          | `string`         | `null`                            | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`          | `string`         | `null`                            | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `disabled`      | `boolean`        | `false`                           | Adds the `n-disabled` class, also inside a disabled `n-form-item`. The stylesheet dims the field and turns off pointer input on it. The input itself is not disabled, so it can still be reached with the Tab key. |
| `min-duration`  | `any`            | `null`                            | Declared, but not read by the component in the current code. |
| `max-duration`  | `any`            | `null`                            | Declared, but not read by the component in the current code. |
| `negative-text` | `string`         | `'Negative duration'`             | Declared, but not read by the component in the current code. |
| `format`        | `string`         | `'YYYY-MM-DD HH:mm:ss'`           | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `number` | The new duration in seconds. |
| `clear`             | —        | Fired after the clear button reset the value. |