# Tags

A small label with a tinted background, optionally with an icon. Use it to mark items with a category, a state or a keyword.

```html
<n-tag type="success" icon="fa fa-check">Published</n-tag>
```

## Examples

### Basic tag

See the props and slots of [`n-tag`](#n-tag)

::: demo tags/basic
`type` picks the colour and `size` the height. `icon` adds an icon before the text, or after it with `icon-position`.
:::

### Colours

See the props and slots of [`n-tag`](#n-tag)

::: demo tags/colors
`color` takes a number from `1` to `19` and colours the tag from the tag palette, independent of `type`.
:::

## n-tag

A label with a tinted background, coloured by `type` or by `color`.

The tag is at most 160px wide; longer text is cut off with an ellipsis. Without `type` and `color` it takes its colours from the nearest ancestor type.

### Props

| Prop            | Type               | Default    | Description |
| --------------- | ------------------ | ---------- | ----------- |
| `type`          | `string`           | `null`     | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. |
| `color`         | `string \| number` | `null`     | A colour from the tag palette, `1` to `19`. Larger numbers wrap around. `0` adds no colour, because the component treats it as empty. |
| `icon`          | `string`           | `''`       | Icon classes, such as `fa fa-check`. |
| `icon-position` | `string`           | `'before'` | `before` or `after` the text. |
| `size`          | `string`           | `null`     | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The text of the tag. |