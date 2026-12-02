# Button

A clickable button with optional icon and several looks: solid, glass, link, round and square. Use `n-button-group` to join buttons into one bar.

```html
<n-button type="primary" icon="fa fa-search" @click="search">Search</n-button>
```

## Examples

### Basic button

See the props, events and slots of [`n-button`](#n-button)

::: demo button/basic
`type` picks the colour and `size` the height. `icon` adds an icon before the label, or after it with `icon-position`.
:::

### Glass

See the props, events and slots of [`n-button`](#n-button)

::: demo button/glass
`glass` swaps the solid fill for a translucent background in the colour of the `type`.
:::

### Glass link

See the props, events and slots of [`n-button`](#n-button)

::: demo button/glass-link
`glass` together with `link` shows a text link that keeps the padding and shape of a button.
:::

### Link

See the props, events and slots of [`n-button`](#n-button)

::: demo button/link
`link` shows the button as a text link in the colour of the `type`.
:::

### Round

See the props, events and slots of [`n-button`](#n-button)

::: demo button/round
`round` gives the button fully rounded corners.
:::

### Square

See the props, events and slots of [`n-button`](#n-button)

::: demo button/square
`square` makes the button as wide as it is high and leaves out the label, so only the `icon` shows.
:::

### Button group

See the props, events and slots of [`n-button-group`](#n-button-group) and [`n-button`](#n-button)

::: demo button/group
`n-button-group` joins its buttons into one bar and passes `size` and `type` on to them. `disabled` is set on each button, as the group alone blocks presses but leaves the buttons looking enabled.
:::

## n-button

A button that emits `click` on a left mouse press.

`click` fires on `pointerdown` with the left button, not on the native `click`, so it fires before the button is released. The `nativeType` prop is the tag name of the rendered element, not its `type` attribute: the default renders a `<button>` without a `type`, which submits a surrounding native `<form>`. With `square` the default slot is not rendered, so only the icon shows.

### Props

| Prop            | Type      | Default     | Description |
| --------------- | --------- | ----------- | ----------- |
| `type`          | `string`  | `null`      | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of an ancestor applies. |
| `size`          | `string`  | `null`      | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of an ancestor applies. |
| `disabled`      | `boolean` | `false`     | Disables the button. It is also disabled inside a disabled `n-form-item`. |
| `load`          | `boolean` | `false`     | Adds the `n-load` class for a loading state. |
| `icon`          | `string`  | `''`        | Icon class, such as `fa fa-search`. |
| `icon-position` | `string`  | `'before'`  | `before` or `after` the label. |
| `native-type`   | `string`  | `'button'`  | Tag name of the rendered element, such as `button` or `a`. |
| `link`          | `boolean` | `false`     | Shows the button as a text link. |
| `glass`         | `boolean` | `false`     | Uses a translucent background. |
| `round`         | `boolean` | `false`     | Uses fully rounded corners. |
| `square`        | `boolean` | `false`     | Makes the button square and hides the label, for icon-only buttons. |

### Events

| Event      | Payload        | Description |
| ---------- | -------------- | ----------- |
| `click`    | `PointerEvent` | Left mouse press on the button. |
| `dblclick` | `MouseEvent`   | Double click on the button. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The label. Not rendered when `square` is set. |

## n-button-group

A wrapper that joins its buttons into one bar.

The group only sets classes. Its `size` and `type` reach the buttons through the CSS classes of the ancestor, but `disabled` does not. On the group it adds the `n-disabled` class, which turns off pointer input for the whole bar while the buttons keep their normal look, so set it on each button as well.

### Props

| Prop       | Type      | Default | Description |
| ---------- | --------- | ------- | ----------- |
| `type`     | `string`  | `null`  | Colour type for the buttons inside. |
| `size`     | `string`  | `null`  | `xs`, `sm`, `md`, `lg` or `xl` for the buttons inside. |
| `disabled` | `boolean` | `false` | Adds the `n-disabled` class to the group, which turns off pointer input for it. The buttons keep their normal look. |
| `load`     | `boolean` | `false` | Adds the `n-load` class. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-button` elements. |