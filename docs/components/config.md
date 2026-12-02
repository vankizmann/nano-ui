# Config

Renders a tree of components from a plain object instead of a template. Use it when a form or layout comes from data, such as settings defined on the server.

```html
<n-config :model-value="model" :config="config" />
```

## Examples

### Basic config

See the props of [`n-config`](#n-config) and the [config format](#config-format)

::: demo config/basic
`config` describes three form items and `model-value` holds their data. Each input is tied to a field with `binds`, and `vIf` renders the email item only while the newsletter switch is on.
:::

The example imports its config from the shared demo data:

```js
const FormConfig = {
    'NFormItem:name': {
        props: { label: 'Name' },
        content: {
            'NInput': { binds: { modelValue: '$model.name' } },
        },
    },
    'NFormItem:newsletter': {
        props: { label: 'Newsletter' },
        content: {
            'NSwitch': { binds: { modelValue: '$model.newsletter' }, content: 'Send me the newsletter' },
        },
    },
    'NFormItem:email': {
        vIf: '$model.newsletter',
        props: { label: 'Email' },
        content: {
            'NInput': { binds: { modelValue: '$model.email' }, props: { placeholder: 'you@example.com' } },
        },
    },
};
```

### Props, events and scope

See the props of [`n-config`](#n-config) and the [config format](#config-format)

::: demo config/scope
A `'$scope.limit'` path in `props` reads the `max` of the input from the `scope` prop, and `'!$model.count'` disables the button while the count is `0`. The `click` handler in `events` runs with `scope` as `this`.
:::

## Config format

Each key of `config` names what to render: a globally registered component such as `NInput` or `n-input`, or one of the elements `div`, `a`, `p`, `span` and `iframe`. Everything after a colon is dropped, so `NFormItem:name` and `NFormItem:email` can sit side by side. A value that is not an object, such as a string, is rendered as it is. An object value describes the node:

| Key       | Description |
| --------- | ----------- |
| `props`   | Props for the node. Kebab-case keys are turned into camelCase. See the value rules below. |
| `binds`   | Two-way bindings. Each key is a prop; the value is a path such as `'$model.name'`, or `{ value: '$model.name', fallback: '' }`. The node gets the value at the path, and its `update:<key>` event writes back to it. A `fallback` is written to the path first when it does not exist. In the current code all bindings of one node end up on the path of the last one, so give a node a single binding. |
| `events`  | Event handlers, such as `click` or `onClick`. Each is a function called with the event arguments and `this` set to the `scope` prop. |
| `content` | The default slot: a string, a function called with the controller as `this`, or another config object. |
| `slots`   | Named slots, each in the same form as `content`. Slot props are not passed on. |
| `vIf`     | A condition, or an array of conditions that must all hold. The node is rendered only when all are truthy. |
| `vAwait`  | Like `vIf`, but a path only has to exist, not be truthy. |
| `vShow`   | Like `vIf`, but the node is rendered and hidden with `display: none`. |

Values in `props` and conditions follow these rules:

- A string that contains `$model`, `$scope` or `$global` is a path into `model-value`, `scope` or `globalThis`, such as `'$model.user.name'`. In `props` a leading `!` negates the result and `!!` turns it into a boolean. Conditions do not know the `!` prefix: a path written with it never holds, so negate with a function instead.
- `$extra` (the `extra-value` prop) is only resolved in `binds`. In `props` and conditions a `'$extra...'` string is not treated as a path.
- Another string in `props`, and a string given as `content` or as a slot, is translated with `Locale.trans` when it starts with `@`; write `\@` for a literal `@`. In a condition such a string always holds.
- A function is called with `model-value` as its argument and `scope` as `this`, and its result is used. To pass a function as the prop itself, prefix the key with `!`, such as `'!format'`; it is then bound to `scope`.

## n-config

Renders the nodes described by `config`, reading and writing data in `model-value`.

The component renders no element of its own, only the nodes, and ignores attributes. It never emits `update:modelValue`: bindings write into the `model-value` object in place, so pass a reactive object.

### Props

| Prop          | Type     | Default | Description |
| ------------- | -------- | ------- | ----------- |
| `config`      | `object` | `null`  | The nodes to render, as described above. |
| `model-value` | `object` | `null`  | The data that `$model` paths point to. |
| `extra-value` | `object` | `null`  | The data that `$extra` paths point to. |
| `scope`       | `object` | `null`  | The data that `$scope` paths point to, and `this` in functions and event handlers. |