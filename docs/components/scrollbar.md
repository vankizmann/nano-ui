# Scrollbar

A scroll container that hides the browser's scrollbars and draws its own, which look the same on every system. Give it a height or a max height and put the content inside.

```html
<n-scrollbar style="height: 300px">
    <div>Long content</div>
</n-scrollbar>
```

## Examples

### Basic scrollbar

See the props, events and slots of [`n-scrollbar`](#n-scrollbar)

::: demo scrollbar/basic
With a fixed `height` and content that is larger in both directions, the scrollbar draws a vertical and a horizontal bar.
:::

### Vertical only

See the props, events and slots of [`n-scrollbar`](#n-scrollbar)

::: demo scrollbar/vertical
`overflow-x` set to `false` turns off horizontal scrolling and leaves out the horizontal bar, so content that is too wide is cut off.
:::

### Max height

See the props, events and slots of [`n-scrollbar`](#n-scrollbar)

::: demo scrollbar/max-height
With a `max-height` instead of a `height`, the scrollbar is as high as its content and starts to scroll once the content is higher than the limit.
:::

## n-scrollbar

A container with custom scrollbars around its content.

The content sits over a spacer that takes the content's size, so the scrollbar grows with its content until a `height` or `max-height` on it stops it. The bars are built when the component mounts and follow size changes of the content. `overflow-x` and `overflow-y` are read once at mount; changing them later only toggles the classes, not the bars.

### Props

| Prop         | Type      | Default        | Description |
| ------------ | --------- | -------------- | ----------- |
| `overflow-x` | `boolean` | `true`         | Allows horizontal scrolling and draws the horizontal bar. |
| `overflow-y` | `boolean` | `true`         | Allows vertical scrolling and draws the vertical bar. |
| `wrap-class` | `string`  | `':bem__wrap'` | Class of the element around the slot. `:bem` is replaced by `n-scrollbar`, so the default is `n-scrollbar__wrap`. |

### Events

| Event    | Payload  | Description |
| -------- | -------- | ----------- |
| `ready`  | `object` | Fired once on mount, when the bars exist. The payload is the component's internal controller. |
| `scroll` | —        | Declared, but never emitted by the component in the current code. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The scrollable content. |