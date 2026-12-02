# Drawer

A panel that slides in from the left or right edge of the screen, above a backdrop. Use it for navigation, settings or details that should not replace the page.

```html
<n-button>Open</n-button>
<n-drawer>
    Drawer content
</n-drawer>
```

## Examples

### Basic drawer

See the props, events, slots and methods of [`n-drawer`](#n-drawer)

::: demo drawer/basic
The button opens the drawer because it is the element right before it, and the buttons inside call `close()`. `position` picks the edge and `width` the width of the frame. The drawer reads `closable` only when it mounts, so the demo rebuilds it with `:key` when the switch changes.
:::

The content area has no padding of its own (see the `default` slot), so the demo adds it.

## n-drawer

A side panel with header, scrollable content and footer, shown above a backdrop.

The target is the element right before the drawer, unless `target` names a CSS selector; a click on the target opens the drawer. On mount the drawer moves its element to `<body>`. While it is open, clicking outside its frame or pressing Escape closes it when `closable` is on, but only if it is the topmost modal or popover.

`v-model` is read when the drawer mounts, and it is updated when the drawer opens or closes. Changing it from outside later does not open or close the drawer: it only shows or hides the content. Use the target, or the `open()` and `close()` methods. `target`, `listen`, `closable`, `before-open` and `before-close` are also read once on mount.

### Props

| Prop           | Type               | Default   | Description |
| -------------- | ------------------ | --------- | ----------- |
| `v-model`      | `boolean`          | `false`   | Whether the drawer is open, bound as `modelValue`. `true` on mount opens it. |
| `target`       | `string`           | `null`    | CSS selector of the element that opens the drawer on click. Without it the previous sibling element is used. |
| `listen`       | `boolean`          | `true`    | Open the drawer when the target is clicked. |
| `closable`     | `boolean`          | `true`    | Close on a click outside the frame or on Escape. |
| `position`     | `string`           | `'right'` | `left` or `right`. The validator also accepts `top` and `bottom`, but the stylesheet has no rules for them. |
| `width`        | `string \| number` | `null`    | Width of the frame. A number is read as pixels, a string as any CSS length. The frame is at least 300px wide. |
| `height`       | `string \| number` | `null`    | Height of the frame. A number is read as pixels, a string as any CSS length. |
| `scrollbar`    | `boolean`          | `true`    | Wraps the default slot in an `n-scrollbar`. |
| `before-open`  | `Function`         | `null`    | Called before the drawer opens. Return `false` to stay closed, or a promise to open once it resolves. |
| `before-close` | `Function`         | `null`    | Called before the drawer closes. Return `false` to stay open, or a promise to close once it resolves. |
| `size`         | `string`           | `null`    | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`         | `string`           | `null`    | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `theme`        | `string`           | `'dark'`  | Adds the class `n-theme-<theme>`. |
| `load`         | `boolean`          | `false`   | Adds the `n-load` class. |
| `mode`         | `string`           | `'modal'` | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | `true` when the drawer opens, `false` when it closes. |
| `open`              | —         | The drawer opened. |
| `close`             | —         | The drawer closed. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The content, inside a scrollbar unless `scrollbar` is off. The stylesheet pads `.n-drawer__wrap`, which the drawer does not render, so the content has no padding. |
| `header`  | Content above the content area. |
| `footer`  | Content below the content area. |
| `raw`     | Replaces the whole frame. Receives `{ props }`, the frame props with `width` and `height` as `style`. |

### Methods

| Method                | Description |
| --------------------- | ----------- |
| `open()`              | Opens the drawer. |
| `close(force = false)` | Closes the drawer. Without `force` it stays open while a popover or modal opened from inside it is still open. |