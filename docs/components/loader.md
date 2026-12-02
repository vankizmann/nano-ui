# Loader

A wrapper that lays a spinner over its content while something loads. It keeps the spinner up a little longer after loading ends, so quick operations do not flicker.

```html
<n-loader :visible="loading">
    <p>Content</p>
</n-loader>
```

## Examples

### Basic loader

See the props and slots of [`n-loader`](#n-loader)

::: demo loader/basic
`visible` lays the spinner over the content. `size` sets the size of the spinner and `type` its colour.
:::

### Minimum and debounce

See the props and slots of [`n-loader`](#n-loader)

::: demo loader/timing
After `visible` turns off, the spinner stays for `minimum` and then for `debounce` milliseconds. Here the load itself takes only 50 ms.
:::

### Nested loader

See the props and slots of [`n-loader`](#n-loader)

::: demo loader/nested
An `n-loader` inside an active `n-loader` hides its own spinner, so only the outer one shows. Turn the outer loader off to see the inner one.
:::

## n-loader

A container that covers its content with a spinner while `visible` is true.

Turning `visible` on shows the spinner at once. Turning it off starts a timer: the spinner stays for `minimum` milliseconds (plus about 10), then for another `debounce` milliseconds, and only then disappears. The `minimum` is counted from the moment `visible` turns off, not from when the spinner appeared. Turning `visible` back on while the timer runs cancels it. A loader nested inside an active loader hides its own spinner. While the spinner shows, an overlay covers the content, so it cannot be clicked.

### Props

| Prop       | Type      | Default | Description |
| ---------- | --------- | ------- | ----------- |
| `visible`  | `boolean` | `false` | Shows the spinner over the content. |
| `minimum`  | `number`  | `120`   | Milliseconds the spinner waits after `visible` turns off before the debounce starts. |
| `debounce` | `number`  | `120`   | Milliseconds the spinner stays after the minimum has passed. |
| `size`     | `string`  | `null`  | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`     | `string`  | `null`  | Colour type of the spinner: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The content the spinner covers. |