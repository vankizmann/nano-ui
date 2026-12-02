# Checkbox

A box that is either checked or not. Use a single `n-checkbox` for a yes/no value, or several inside an `n-checkbox-group` to pick any number of values.

```html
<n-checkbox v-model="accepted">I accept the terms</n-checkbox>

<n-checkbox-group v-model="toppings">
    <n-checkbox value="cheese">Cheese</n-checkbox>
    <n-checkbox value="olives">Olives</n-checkbox>
</n-checkbox-group>
```

## Examples

### Basic checkbox

See the props, events and slots of [`n-checkbox`](#n-checkbox)

::: demo checkbox/basic
A single `n-checkbox` toggles its `v-model` between `true` and `false`. `size`, `type` and `disabled` work as on other fields.
:::

### Checkbox group

See the props, events and slots of [`n-checkbox-group`](#n-checkbox-group) and [`n-checkbox`](#n-checkbox)

::: demo checkbox/group
`n-checkbox-group` collects the `value` of every checked checkbox in its `v-model` array. `align` puts the checkboxes side by side or below each other, and `size` and `type` on the group reach every checkbox. `disabled` is set on each checkbox, as the group has no such prop.
:::

### Select all

See the props, events and slots of [`n-checkbox`](#n-checkbox) and [`n-checkbox-group`](#n-checkbox-group)

::: demo checkbox/select-all
A checkbox with `global` selects all values of its group, or clears them when all are selected. It shows a minus while only some are selected.
:::

### Button view

See the props, events and slots of [`n-checkbox-group`](#n-checkbox-group) and [`n-checkbox`](#n-checkbox)

::: demo checkbox/button
`view="button"` on the group shows every checkbox as a bordered box.
:::

### Allow uncheck

See the props, events and slots of [`n-checkbox`](#n-checkbox)

::: demo checkbox/allow-uncheck
With `allow-uncheck` a `disabled` checkbox that is checked stays clickable, so it can be unchecked. Once unchecked it is disabled like the others.
:::

## n-checkbox

A checkbox that toggles its `v-model` between `true` and `false`, or a value in the array of an `n-checkbox-group`.

Inside an `n-checkbox-group` the checked state follows the group: the checkbox is checked while its `value` is in the group's array, and clicking it adds or removes that value. A checkbox with `global` is a "select all" box for its group. It is checked when the group holds as many values as there are other checkboxes, shows a minus while some are selected, and clicking it selects all values or clears the array. Bind `v-model` on the group when you use a `global` checkbox; without it the other checkboxes show as unchecked after "select all". A `global` checkbox outside a group throws `NCheckboxGroup is required on global!`.

### Props

| Prop            | Type                          | Default      | Description |
| --------------- | ----------------------------- | ------------ | ----------- |
| `v-model`       | `number \| boolean`           | `false`      | The checked state, bound as `modelValue`. Inside a group it is set from the group's value. |
| `value`         | `number \| boolean \| string` | `null`       | The value added to the group's array when checked. |
| `global`        | `boolean`                     | `false`      | Turns the checkbox into a "select all" box for its group. Read once when the checkbox is created. |
| `allow-uncheck` | `boolean`                     | `false`      | A disabled checkbox that is checked stays clickable, so it can be unchecked. Once unchecked it is disabled again. |
| `view`          | `string`                      | `'checkbox'` | `checkbox` (box with a tick) or `button` (bordered box). Inside a group the group's `view` wins. |
| `size`          | `string`                      | `null`       | `xs`, `sm`, `md`, `lg` or `xl`. Without it the size of the group or the base size applies. |
| `type`          | `string`                      | `null`       | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the type of the group or the base type applies. |
| `disabled`      | `boolean`                     | `false`      | Disables the checkbox. It is also disabled inside a disabled `n-form-item`. |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | The new checked state after a click. Not emitted by a `global` checkbox. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The label next to the checkbox. Clicking the label toggles too. |

### Methods

| Method     | Description |
| ---------- | ----------- |
| `toggle()` | Does the same as a click: toggles the checkbox, or selects all / clears the group for a `global` checkbox. |

## n-checkbox-group

A container that collects the values of its checked `n-checkbox` elements in an array.

`size` and `type` are set as classes on the group, so checkboxes without their own `size` or `type` take them over. The group has no `disabled` prop; disable the checkboxes or the surrounding `n-form-item` instead. Through a template ref the group also exposes `checked` (all checkboxes selected) and `intermediate` (at least one selected).

### Props

| Prop      | Type     | Default        | Description |
| --------- | -------- | -------------- | ----------- |
| `v-model` | `array`  | `[]`           | The values of the checked checkboxes, bound as `modelValue`. |
| `align`   | `string` | `'horizontal'` | `horizontal` or `vertical`. |
| `view`    | `string` | `'checkbox'`   | Look of every checkbox in the group: `checkbox` or `button`. |
| `size`    | `string` | `null`         | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`    | `string` | `null`         | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. Without it the base type applies. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `array` | The new array after a checkbox was toggled. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-checkbox` elements. |

### Methods

| Method     | Description |
| ---------- | ----------- |
| `global()` | Selects all checkbox values, or clears the array when all are selected already. Same as clicking a `global` checkbox. |