# Confirm

A dialog that asks the user to confirm or cancel an action. It opens in the middle of the screen above a backdrop and returns a promise with the answer.

```js
Confirm.make('Delete this item?', 'danger')
    .then(() => deleteItem())
    .catch(() => {});
```

## Examples

### Basic confirm

See the arguments of [`Confirm.make()`](#confirm-make)

::: demo confirm/basic
`Confirm.make()` takes the options, here `text` and `size`, and the `type`. `Confirm` is set on `globalThis` when nano-ui loads, and the `Install` plugin adds it to every component, so a template can call `Confirm.make()` directly and a method can use `this.Confirm`. In `<script setup>` use `globalThis.Confirm`.
:::

### Button labels

See the arguments of [`Confirm.make()`](#confirm-make)

::: demo confirm/labels
`cancelText` and `confirmText` replace the labels of the two buttons.
:::

## Confirm.make()

Opens a confirm dialog with a text, an icon for its type and a Cancel and a Confirm button.

```js
Confirm.make(options = {}, type = null)
```

| Argument  | Type               | Default | Description |
| --------- | ------------------ | ------- | ----------- |
| `options` | `string \| object` | `{}`    | The text, or an options object (see below). |
| `type`    | `string`           | `null`  | `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Overrides `options.type`. |

**Returns** `Promise` — resolves with `1` when the user presses Confirm, rejects with `0` when the user presses Cancel, clicks the backdrop or presses Escape.

Always handle the rejection, or a cancelled dialog shows up as an unhandled promise rejection. The buttons react on pointer down with the left button. The dialog has no option to turn off closing by backdrop or Escape.

| Option        | Type     | Default     | Description |
| ------------- | -------- | ----------- | ----------- |
| `text`        | `string` | `null`      | The question. It is inserted as HTML, so escape text that comes from users. Without it the dialog shows the word `null`. |
| `type`        | `string` | `null`      | Colour type. It also picks the icon: `info`, `success`, `warning` and `danger` have their own, every other type uses the `default` icon. |
| `size`        | `string` | `null`      | `xs`, `sm`, `md`, `lg` or `xl`. |
| `theme`       | `string` | `'dark'`    | Adds the class `n-theme-<theme>`. |
| `cancelText`  | `string` | `'Cancel'`  | Label of the cancel button, inserted as HTML. The default is translated with `Locale.trans()`, your own text is used as it is. |
| `confirmText` | `string` | `'Confirm'` | Label of the confirm button, inserted as HTML. The default is translated with `Locale.trans()`, your own text is used as it is. |

```js
async function remove(item) {

    try {
        await Confirm.make({ text: 'Delete this item?', confirmText: 'Delete' }, 'danger');
    } catch (e) {
        return;
    }

    await api.delete(item.id);
}
```