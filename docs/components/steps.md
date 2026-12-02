# Steps

A sequence of panels shown one at a time, with a header row that shows how far along you are. Each panel is an `n-steps-item` inside `n-steps`, and each item can block the way forward until its content is valid.

```html
<n-steps v-model="step" :render-navigation="true">
    <n-steps-item name="account" label="Account" :before-close="validate">...</n-steps-item>
    <n-steps-item name="confirm" label="Confirm">...</n-steps-item>
</n-steps>
```

## Examples

### Basic steps

See the props, events and slots of [`n-steps`](#n-steps) and [`n-steps-item`](#n-steps-item)

::: demo steps/basic
`v-model` holds the `name` of the active `n-steps-item`, and `label`, `description` and `icon` fill its header. `render-navigation` adds the back and next buttons, `render-complete` turns the next button on the last step into a complete button that emits `complete`, and `allow-jump` lets a click on a header open that step.
:::

### Guards

See the props and slots of [`n-steps-item`](#n-steps-item) and [`n-steps`](#n-steps)

::: demo steps/guards
`before-close` on the first step keeps you there until a name is entered, and `before-open` on the second step waits for a promise, while the next button shows its loading state. `layout` puts a `progress` slot between the buttons, which shows a text while a guard is pending.
:::

## n-steps

The container that draws the header row and shows the active `n-steps-item`.

A move to another step, by the buttons, a header click or the `goto`, `next` and `prev` methods, runs the guards of the items involved. Going forward runs `before-close` of the step you leave and then `before-open` of the step you open; going back runs only `before-open`. Completing runs `before-close` of the last step before `complete` is emitted. While a guard is pending, further moves are ignored. A change of `v-model` from outside runs no guards. When `v-model` names no existing item, the first item is shown, but the model is not updated. Only the active panel is rendered, so a panel's content is created anew each time its step opens; keep form values in `v-model` bindings outside the panel.

### Props

| Prop                | Type      | Default                      | Description |
| ------------------- | --------- | ---------------------------- | ----------- |
| `v-model`           | `string`  | `'default'`                  | The `name` of the active item, bound as `modelValue`. |
| `allow-jump`        | `boolean` | `false`                      | Opens a step when its header is clicked, also several steps ahead. Only the step you leave and the step you open run their guards. |
| `render-navigation` | `boolean` | `false`                      | Shows back and next buttons below the panel. |
| `layout`            | `array`   | `['prev', 'spacer', 'next']` | Order of the parts in the navigation: `prev`, `next`, `complete` and `spacer`, or the name of a slot. |
| `render-complete`   | `boolean` | `false`                      | Replaces the `next` button on the last step with the `complete` button. Only matters with `render-navigation`. |
| `complete-label`    | `string`  | `'Complete'`                 | Text of the complete button. |
| `complete-type`     | `string`  | `null`                       | Colour type of the complete button. Without it the button takes `type`. |
| `prev-text`         | `string`  | `'Back'`                     | Text of the back button. |
| `next-text`         | `string`  | `'Next'`                     | Text of the next button. |
| `load`              | `boolean` | `false`                      | Shows the loading overlay. |
| `size`              | `string`  | `null`                       | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`              | `string`  | `null`                       | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |

### Events

| Event               | Payload  | Description |
| ------------------- | -------- | ----------- |
| `update:modelValue` | `string` | The `name` of the step the user moved to, once its guards passed. |
| `complete`          | `string` | The `name` of the active step, when the complete button or `complete()` was used and `before-close` passed. |

### Methods

| Method       | Returns            | Description |
| ------------ | ------------------ | ----------- |
| `next()`     | `Promise<boolean>` | Moves to the next step. Resolves `true` when the step changed. |
| `prev()`     | `Promise<boolean>` | Moves to the previous step. |
| `goto(name)` | `Promise<boolean>` | Moves to the step with that `name`. |
| `complete()` | `Promise<boolean>` | Runs `before-close` of the active step and emits `complete` when it passes. |

### Slots

| Slot                 | Description |
| -------------------- | ----------- |
| `default`            | The `n-steps-item` elements. |
| any name in `layout` | Renders in that place of the navigation. Gets `{ prev, next, goto, complete, first, last, pending }`: the move and complete functions, whether there is no step before or after the active one, and whether a guard is running. |

## n-steps-item

One step of an `n-steps`, with its header and panel.

Headers are ordered by `sort`. A step before the active one shows a check mark, the active one is highlighted. A guard is a function that gets `{ from, to, direction }`, with `direction` being `'next'`, `'prev'` or `'complete'` (then `to` is `null`), and returns a boolean or a promise; `false` or a rejected promise blocks the move, anything else lets it through.

### Props

| Prop           | Type               | Default     | Description |
| -------------- | ------------------ | ----------- | ----------- |
| `name`         | `string`           | `'default'` | Identifies the item; `v-model` of `n-steps` holds it. |
| `label`        | `string`           | `null`      | Title in the header. |
| `description`  | `string`           | `null`      | Smaller text below the title. |
| `icon`         | `string`           | `null`      | Icon classes shown in the marker instead of the step number, such as `fa fa-flag`. |
| `before-open`  | `Function`         | `null`      | Guard that runs before the step opens. |
| `before-close` | `Function`         | `null`      | Guard that runs before the step is left forward or completed. |
| `sort`         | `number \| string` | `null`      | Position of the step among the items. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The panel content. |
| `header`  | Replaces the marker and text in the header. Gets `{ index, state, label, description }`, with `state` being `'done'`, `'active'` or `'pending'`. |