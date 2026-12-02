# Rating

A row of stars that shows a rating, followed by the value as text. It only displays a value; it does not let the user pick one.

```html
<n-rating :model-value="4.5" />
```

## Examples

### Basic rating

See the props of [`n-rating`](#n-rating)

::: demo rating/basic
`model-value` is the rating to show, set here with the number field, as the stars cannot be clicked. `size` and `type` set the size and the colour type.
:::

### Custom text

See the props of [`n-rating`](#n-rating)

::: demo rating/custom-text
`stars-text` holds three texts separated by `|`: for a value of `0`, of `1`, and of `2` and more. `:count` is replaced by the formatted value.
:::

### Rounding

See the props of [`n-rating`](#n-rating)

::: demo rating/rounding
The stars show the value rounded to a multiple of `step-size`. `closest-value` puts the rounded value into the text as well, and `decimals` sets its decimal places.
:::

## n-rating

A read-only star rating with a text label.

The value is rounded to the nearest multiple of `step-size` before the stars are drawn. A star is full when the rounded value reaches its position and half when it reaches the position minus `0.5`. The component neither handles clicks nor emits events.

### Props

| Prop            | Type               | Default                              | Description |
| --------------- | ------------------ | ------------------------------------ | ----------- |
| `model-value`   | `string \| number` | `0`                                  | The rating to show. Strings are converted to numbers. |
| `stars`         | `number`           | `5`                                  | Number of stars. The value is not scaled to it. |
| `step-size`     | `number`           | `0.5`                                | The value is rounded to a multiple of this for the stars. Use `0.5` for half stars or `1` for whole stars; other values are not supported. |
| `closest-value` | `boolean`          | `true`                               | Shows the rounded value in the text. When `false`, the text shows the raw value, while the stars still use the rounded one. |
| `decimals`      | `number`           | `1`                                  | Decimal places in the text. |
| `stars-text`    | `string`           | `'No stars\|:count Star\|:count Stars'` | The text after the stars, chosen by count with `Locale.choice`: the first part for `0`, the second for `1`, the third for `2` and more. Values between `0` and `2` other than `1`, such as `1.5`, also get the first part. `:count` is replaced by the formatted value. |
| `size`          | `string`           | `null`                               | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`          | `string`           | `null`                               | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |