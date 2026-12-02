# Popover

A floating panel that opens next to a target element on click, hover or right click. Use it for menus, small forms or extra information; `n-popover-option` and `n-popover-group` build menus inside it.

```html
<n-button>Open</n-button>
<n-popover>
    Popover content
</n-popover>
```

## Examples

### Basic popover

See the props, events, slots and methods of [`n-popover`](#n-popover)

::: demo popover/basic
The popover opens next to the button before it, on click or hover depending on `trigger`, and `v-model` follows its state. The button in the `footer` slot calls `close()`. The popover reads `trigger` only when it mounts, so the demo rebuilds it with `:key` when the trigger changes.
:::

### Menu

See the props, events and slots of [`n-popover`](#n-popover), [`n-popover-group`](#n-popover-group) and [`n-popover-option`](#n-popover-option)

::: demo popover/menu
`n-popover-option` builds the entries of a menu and `n-popover-group` the captions between them. `click-close` decides whether a click on an option closes the popover, and a `disabled` option ignores clicks.
:::

### Position

See the props, events and slots of [`n-popover`](#n-popover)

::: demo popover/position
`position` names the side of the target and the alignment along it. With `toggle` a second click on the target closes the popover again. Both are read only when the popover mounts, so the demo rebuilds it with `:key`.
:::

## n-popover

A floating panel attached to a target element that opens on click, hover or right click.

The target is the element right before the popover, unless `target` names a CSS selector. On mount the popover moves its element to `<body>` and positions itself next to the target. Clicking outside, scrolling the page or pressing Escape closes it. Opening a popover closes other open popovers, except the ones it is nested in.

`target`, `trigger`, `toggle`, `position`, `escape-close`, `scroll-close` and `multi-close` are read once on mount; changing them later has no effect. The same holds for `-1` as `width`. Setting `v-model` from outside does not open or close the popover: it only shows or hides the content. Use the `open()` and `close()` methods instead.

### Props

| Prop           | Type      | Default           | Description |
| -------------- | --------- | ----------------- | ----------- |
| `v-model`      | `boolean` | `false`           | Whether the popover is open, bound as `modelValue`. Updated when the popover opens or closes. |
| `target`       | `string`  | `null`            | CSS selector of the element that opens the popover. Without it the previous sibling element is used. |
| `trigger`      | `string`  | `'click'`         | `click`, `hover` or `context` (right click). |
| `toggle`       | `boolean` | `false`           | With `click` or `context`, a second click on the target closes the popover again. |
| `position`     | `string`  | `'bottom-center'` | `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center`, `bottom-end`, `left-start`, `left-center`, `left-end`, `right-start`, `right-center` or `right-end`. |
| `width`        | `number`  | `null`            | Width in pixels. `-1` uses the width of the target. Without it the content decides. |
| `scrollbar`    | `boolean` | `false`           | Wraps the body in an `n-scrollbar`. |
| `escape-close` | `boolean` | `true`            | Close when Escape is pressed. |
| `scroll-close` | `boolean` | `true`            | Close when the page scrolls. Scrolling inside the popover keeps it open. |
| `multi-close`  | `boolean` | `true`            | Close other open popovers when this one opens. |
| `size`         | `string`  | `null`            | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`         | `string`  | `null`            | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `theme`        | `string`  | `'dark'`          | Adds the class `n-theme-<theme>`. |
| `load`         | `boolean` | `false`           | Adds the `n-load` class. |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | `true` when the popover opens, `false` when it closes. |
| `open`              | —         | The popover opened. |
| `close`             | —         | The popover closed. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The body of the popover. |
| `header`  | Content above the body. |
| `footer`  | Content below the body. |
| `raw`     | Replaces the whole frame, including header, body, footer and `width`. |

### Methods

| Method                                | Description |
| ------------------------------------- | ----------- |
| `open(silent = false)`                | Opens the popover. With `silent` no `open` event or model update is emitted. |
| `close(force = false, silent = false)` | Closes the popover. Without `force` it stays open while a popover or modal opened from inside it is still open. With `silent` no `close` event or model update is emitted. |

## n-popover-group

A caption that separates options inside a popover.

### Props

| Prop       | Type      | Default | Description |
| ---------- | --------- | ------- | ----------- |
| `disabled` | `boolean` | `false` | Adds the `n-disabled` class, which turns off pointer input for the caption. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The caption text. |

## n-popover-option

A clickable menu entry inside a popover.

Clicking or double-clicking an option closes the surrounding popover when `click-close` is on. A `disabled` option is dimmed and ignores pointer input, so it neither emits `click` nor closes the popover.

### Props

| Prop            | Type      | Default   | Description |
| --------------- | --------- | --------- | ----------- |
| `icon`          | `string`  | `''`      | Icon class, such as `fa fa-user`. |
| `icon-position` | `string`  | `'after'` | `before` or `after` the text. |
| `active`        | `boolean` | `false`   | Marks the option as active (`n-active` class). |
| `focus`         | `boolean` | `false`   | Marks the option as focused (`n-focus` class). |
| `click-close`   | `boolean` | `true`    | Close the surrounding popover on click or double click. |
| `disabled`      | `boolean` | `false`   | Dims the option and turns off pointer input for it. It is also disabled inside a disabled `n-form-item`. |

### Events

| Event      | Payload      | Description |
| ---------- | ------------ | ----------- |
| `click`    | `MouseEvent` | The option was clicked. |
| `dblclick` | `MouseEvent` | The option was double-clicked. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The option text. |