# Modal

A dialog window that opens above the page with a backdrop. Use it for forms, details or anything that needs the user's full attention.

```html
<n-button>Open</n-button>
<n-modal v-model="visible">
    Modal content
</n-modal>
```

## Examples

### Basic modal

See the props, events and slots of [`n-modal`](#n-modal)

::: demo modal/basic
`v-model` opens and closes the modal, and `width` sets the width of its frame. With `closable` off, a click on the backdrop or Escape no longer closes it. The modal reads `closable` only when it mounts, so the demo rebuilds it with `:key` when the switch changes.
:::

### Before close

See the props, events, slots and methods of [`n-modal`](#n-modal)

::: demo modal/before-close
`before-close` is called before the modal closes and keeps it open while it returns `false`, here until the checkbox is checked. The button opens the modal because it is the element right before it, and the button in the footer calls `close()`.
:::

The content area has no padding of its own (see the `default` slot), so the demos add it.

## n-modal

A dialog with header, scrollable content and footer, shown above a backdrop.

The target is the element right before the modal, unless `target` names a CSS selector; a click on the target opens the modal. On mount the modal moves its element to `<body>`. Setting `v-model` opens and closes it as well. While the modal is open, clicking outside its frame or pressing Escape closes it when `closable` is on, but only if it is the topmost modal or popover.

`target`, `listen`, `closable`, `before-open` and `before-close` are read once on mount; changing them later has no effect. `v-model` renders and removes the frame on its own, whatever `before-open` and `before-close` answer, so with these two props open and close the modal through the target or the `open()` and `close()` methods.

### Props

| Prop           | Type               | Default   | Description |
| -------------- | ------------------ | --------- | ----------- |
| `v-model`      | `boolean`          | `false`   | Whether the modal is open, bound as `modelValue`. Setting it opens or closes the modal. |
| `target`       | `string`           | `null`    | CSS selector of the element that opens the modal on click. Without it the previous sibling element is used. |
| `listen`       | `boolean`          | `true`    | Open the modal when the target is clicked. |
| `closable`     | `boolean`          | `true`    | Close on a click outside the frame or on Escape. |
| `width`        | `string \| number` | `null`    | Width of the frame. A number is read as pixels, a string as any CSS length. |
| `height`       | `string \| number` | `null`    | Height of the frame. A number is read as pixels, a string as any CSS length. |
| `scrollbar`    | `boolean`          | `true`    | Wraps the default slot in an `n-scrollbar`. |
| `keep`         | `boolean`          | `false`   | Keep the frame and its content rendered while the modal is closed. |
| `before-open`  | `Function`         | `null`    | Called before the modal opens. Return `false` to stay closed, or a promise to open once it resolves. |
| `before-close` | `Function`         | `null`    | Called before the modal closes. Return `false` to stay open, or a promise to close once it resolves. |
| `position`     | `string`           | `'right'` | `top`, `bottom`, `left` or `right`. Adds the class `n-modal--<position>`, but the stylesheet has no rules for these values, so the frame stays centred. |
| `size`         | `string`           | `null`    | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`         | `string`           | `null`    | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |
| `theme`        | `string`           | `'dark'`  | Adds the class `n-theme-<theme>`. |
| `load`         | `boolean`          | `false`   | Adds the `n-load` class. |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | `true` when the modal opens, `false` when it closes. |
| `open`              | —         | The modal opened. |
| `close`             | —         | The modal closed. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The content, inside a scrollbar unless `scrollbar` is off. The stylesheet pads `.n-modal__wrap`, which the modal does not render, so the content has no padding. |
| `header`  | Content above the content area. |
| `footer`  | Content below the content area. |
| `raw`     | Replaces the whole frame. Receives `{ props }`, the frame props with `width` and `height` as `style`. |

### Methods

| Method                                | Description |
| ------------------------------------- | ----------- |
| `open(silent = false)`                | Opens the modal. With `silent` no `open` event or model update is emitted. |
| `close(force = false, silent = false)` | Closes the modal. Without `force` it stays open while a popover or modal opened from inside it is still open. With `silent` no `close` event or model update is emitted. |