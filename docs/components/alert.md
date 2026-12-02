# Alert

A message box that opens in the middle of the screen above a backdrop and waits for the user to press Okay. Unlike a notification, an alert takes focus until it is dismissed.

```js
Alert.make('Your changes were saved.', 'success');
```

`Alert` is set on `globalThis` when nano-ui loads, and the `Install` plugin adds it to every component, so a template can call `Alert.make()` directly and a method can use `this.Alert`. In `<script setup>` use `globalThis.Alert`.

## Examples

### Basic alert

See the arguments of [`Alert.make()`](#alert-make)

::: demo alert/basic
The second argument `type` sets the colour and the icon of the alert. `size` in the options scales it.
:::

### Custom icon

See the arguments of [`Alert.make()`](#alert-make)

::: demo alert/icon
`icon` replaces the icon that the `type` would pick. Without it `info`, `success`, `warning` and `danger` show their own icon and every other type the default one.
:::

### Closable

See the arguments of [`Alert.make()`](#alert-make)

::: demo alert/closable
With `closable` set to `false` a click on the backdrop or Escape no longer closes the alert, so it stays until Okay is pressed.
:::

### Okay text

See the arguments of [`Alert.make()`](#alert-make)

::: demo alert/okay-text
`okayText` sets the label of the button.
:::

## Alert.make()

Opens an alert with a text, an icon for its type and an Okay button.

```js
Alert.make(options = {}, type = null)
```

| Argument  | Type               | Default | Description |
| --------- | ------------------ | ------- | ----------- |
| `options` | `string \| object` | `{}`    | The text, or an options object (see below). |
| `type`    | `string`           | `null`  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Overrides `options.type`. |

**Returns** `undefined`.

The alert closes when Okay is pressed. When `closable` is on, a click on the backdrop or Escape closes it too. Several alerts can be open at once; each one stacks above the last.

| Option      | Type      | Default    | Description |
| ----------- | --------- | ---------- | ----------- |
| `text`      | `string`  | `null`     | The message. It is inserted as HTML, so escape text that comes from users. |
| `type`      | `string`  | `null`     | Colour type. It also picks the icon: `info`, `success`, `warning` and `danger` have their own, every other type uses the `default` icon. |
| `icon`      | `string`  | `null`     | Icon class, such as `fa fa-bell`. Replaces the icon picked by `type`. |
| `size`      | `string`  | `null`     | `xs`, `sm`, `md`, `lg` or `xl`. |
| `theme`     | `string`  | `'dark'`   | Adds the class `n-theme-<theme>`. |
| `closable`  | `boolean` | `true`     | Close on a backdrop click or Escape. |
| `okayText`  | `string`  | `'Okay'`   | Label of the button. The default is translated with `Locale.trans()`; a label you pass is inserted as HTML as it is. |

```js
Alert.make({
    text: 'The file is too large.', icon: 'fa fa-file', closable: false,
}, 'warning');
```