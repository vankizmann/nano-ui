# Notification

A short message that appears in a corner of the screen and disappears on its own. Use it for feedback that does not need an answer, such as "Saved".

```js
Notify.make('Operation successful!', 'success');
```

`Notify` is set on `globalThis` when nano-ui loads, and the `Install` plugin adds it to every component, so a template can call `Notify.make()` directly and a method can use `this.Notify`. In `<script setup>` use `globalThis.Notify`.

## Examples

### Basic notification

See the arguments of [`Notify.make()`](#notify-make)

::: demo notify/basic
The second argument `type` sets the colour and the icon of the notification. `size` in the options scales it.
:::

### Position

See the arguments of [`Notify.make()`](#notify-make)

::: demo notify/position
`position` picks the corner or edge of the screen where the notification appears. Notifications with the same `position` stack in one frame.
:::

### Duration

See the arguments of [`Notify.make()`](#notify-make)

::: demo notify/duration
`duration` is the time in milliseconds before the notification closes on its own. A click closes it earlier.
:::

## Notify.make()

Shows a notification with a text and an icon for its type.

```js
Notify.make(options = {}, type = null)
```

| Argument  | Type               | Default | Description |
| --------- | ------------------ | ------- | ----------- |
| `options` | `string \| object` | `{}`    | The text, or an options object (see below). |
| `type`    | `string`           | `null`  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Overrides `options.type`. |

**Returns** `undefined`.

The notification closes after `duration` milliseconds, or earlier when it is clicked. Notifications with the same `position` stack in one frame; the frame is removed when its last notification closes.

| Option     | Type     | Default          | Description |
| ---------- | -------- | ---------------- | ----------- |
| `text`     | `string` | `null`           | The message. It is inserted as HTML, so escape text that comes from users. |
| `type`     | `string` | `null`           | Colour type. It also picks the icon: `info`, `success`, `warning` and `danger` have their own, every other type uses the `default` icon. |
| `size`     | `string` | `null`           | `xs`, `sm`, `md`, `lg` or `xl`. |
| `theme`    | `string` | `null`           | Adds the class `n-theme-<theme>`. |
| `position` | `string` | `'bottom-start'` | `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center` or `bottom-end`. |
| `duration` | `number` | `4500`           | Time in milliseconds before the notification closes. |

```js
Notify.make({
    text: 'Operation successful!', position: 'top-end', duration: 5000,
}, 'success');
```