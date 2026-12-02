# Form

`n-form` holds a form's data and errors. Its `n-form-item` children add labels, validation rules, error messages and fields that can be switched on and off. `n-form-group` gathers related items into a titled section that can collapse, `n-form-bag` lists all errors in one place, and `n-form-frame` adds a side menu for long forms built from groups.

```html
<n-form :form="form" :errors="errors">
    <n-form-item prop="name" label="Name" :rules="['required']">
        <n-input v-model="form.name" />
    </n-form-item>
</n-form>
```

## Examples

### Basic form

See the props, events and slots of [`n-form`](#n-form) and [`n-form-item`](#n-form-item)

::: demo form/basic
Bind the data with `form` and put each field into an `n-form-item` with a `label`. `align` puts the labels above or beside the fields, and `size` reaches every field inside.
:::

### Validation

See the props, events and slots of [`n-form-item`](#n-form-item) and [`n-form`](#n-form), and the list of [rules](#rules)

::: demo form/validation
`rules` on an item check `form[prop]` whenever the form data changes, and the first failing message shows below the field. Rules do not run before the first change, so type into a field to see them. `minlength` and `maxlength` compare strictly: `minlength:7` needs at least 8 characters.
:::

### Server errors and the error bag

See the props, events and slots of [`n-form`](#n-form), [`n-form-item`](#n-form-item) and [`n-form-bag`](#n-form-bag)

::: demo form/errors
`errors` adds messages by `prop`, for example from a server response, next to those from `rules`; a value can be a string or an array of strings. `n-form-bag` lists every message of the form with its label, and pressing an entry jumps to the field.
:::

### Conditional fields

See the props, events and slots of [`n-form-item`](#n-form-item)

::: demo form/conditional
`conditional` adds an "Enable field" / "Disable field" toggle to the item and binds it to `v-model`. While it is off, every nano field inside is disabled; the value in `form` stays as it is.
:::

### Unsaved changes

See the props, events and slots of [`n-form`](#n-form)

::: demo form/dirty
`v-model:dirty` turns `true` on the first change of `form`. Set it back to `false` after saving to track the next change.
:::

### Form group

See the props, events and slots of [`n-form-group`](#n-form-group)

::: demo form/group
`n-form-group` puts related items under a header with a `label` and an `icon`. With `collapse` a press on the header shows or hides the body through `v-model`, and `kind` switches between the `classic` and `fieldset` look. The `action` slot adds content to the right side of the header.
:::

### Form frame

See the props, events and slots of [`n-form-frame`](#n-form-frame) and [`n-form-group`](#n-form-group)

::: demo form/frame
`n-form-frame` puts a menu with one link per `n-form-group` beside a scrolling body. Pressing a link scrolls the body to that group. Give the frame a height.
:::

## n-form

The root of a form: it holds the data, validates the items inside it and collects their error messages.

Each `n-form-item` with a `prop` registers with the nearest `n-form`. When anything in `form` changes (the watch is deep), the form runs every item's `rules` against `form[prop]` and keeps the failures. Rules are not run before the first change. The messages shown are those failures merged with the `errors` prop. The form also hashes `form` and sets `dirty` to `true` on the first change after mount; set `dirty` back to `false` through `v-model:dirty` to track the next change. `size` and `type` reach the fields inside through CSS classes. `disabled` adds the `n-disabled` class, which turns off pointer input for the whole form and hides clear buttons. The fields keep their normal look and can still be reached with the keyboard; use a conditional `n-form-item` or each field's own `disabled` to disable them fully.

### Props

| Prop          | Type      | Default      | Description |
| ------------- | --------- | ------------ | ----------- |
| `form`        | `object`  | `null`       | The form data. Item rules read their value from it by `prop`. |
| `errors`      | `object`  | `null`       | Extra error messages by `prop`, for example from a server. A value can be a string or an array of strings. |
| `v-model:dirty` | `boolean` | `false`    | `true` once `form` changed after mount. |
| `align`       | `string`  | `'vertical'` | `vertical` puts labels above the fields, `horizontal` beside them. |
| `kind`        | `string`  | `'classic'`  | Look of the `n-form-group` sections inside: `classic` or `fieldset`. |
| `native-type` | `string`  | `'div'`      | Tag name of the rendered element. |
| `size`        | `string`  | `null`       | `xs`, `sm`, `md`, `lg` or `xl` for the fields inside. |
| `type`        | `string`  | `null`       | Colour type for the fields inside. |
| `disabled`    | `boolean` | `false`      | Adds the `n-disabled` class, which turns off pointer input for the whole form. The fields keep their normal look. |
| `load`        | `boolean` | `false`      | Adds the `n-load` class for a loading state. |
| `square`      | `boolean` | `false`      | Declared, but not read by the component in the current code. |

### Events

| Event          | Payload   | Description |
| -------------- | --------- | ----------- |
| `update:dirty` | `boolean` | `false` once on mount, then `true` on the first change of `form`. |
| `submit`       | none      | Declared, but never emitted in the current code. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The form items and any other content. |

## n-form-item

A labelled row for one field, with its rules and its error message.

The item shows the first message for its `prop` below the field. With `conditional` the item shows an "Enable field" / "Disable field" toggle and binds that state to `v-model`; while it is off, the item gets the `is-disabled` class and every nano field inside it is disabled. Without `conditional` the model is always `true`. Items also register with a surrounding `n-form-group`; when a form bag link points to an item, it opens the surrounding tab, collapse item and form group and scrolls the item into view.

### Props

| Prop            | Type      | Default | Description |
| --------------- | --------- | ------- | ----------- |
| `prop`          | `string`  | `null`  | Key of the field in the form's `form` and `errors`. A dotted path such as `address.city` works for rules. |
| `label`         | `string`  | `null`  | Label above or beside the field. |
| `rules`         | `array`   | `[]`    | Validation rules as strings, such as `['required', 'minlength:3']`. See the table below. |
| `conditional`   | `boolean` | `false` | Adds the enable / disable toggle. |
| `v-model`       | `boolean` | `true`  | Whether a conditional item is enabled, bound as `modelValue`. |
| `tooltip`       | `string`  | `null`  | Declared, but not read by the component in the current code. |
| `condition-on`  | `string`  | `null`  | Declared, but not read: the toggle text is always the translated "Enable field". |
| `condition-off` | `string`  | `null`  | Declared, but not read: the toggle text is always the translated "Disable field". |

### Rules

A rule is a name, optionally followed by `:` and an argument. `email`, `min`, `max`, `minlength` and `maxlength` pass on an empty value. The messages are passed through the pico-js `Locale.trans`.

| Rule                   | Passes when |
| ---------------------- | ----------- |
| `required`             | The value is not empty; a boolean must be `true`. |
| `required_if:<prop>`   | `<prop>` is empty or not true, or the value is not empty; a boolean must be `true`. |
| `required_unless:<prop>` | `<prop>` is not empty, or the value is not empty; a boolean must be `true`. |
| `same:<prop>`          | The value is identical (`===`) to `<prop>`. |
| `diffrent:<prop>`      | The value is not identical to `<prop>`. Spelled as in the code. |
| `value:<text>`         | The value as a string equals `<text>`. |
| `email`                | The value looks like `name@domain.tld`. |
| `min:<n>`              | The value is a number and at least `<n>`. |
| `max:<n>`              | The value is a number and at most `<n>`. |
| `minlength:<n>`        | The string or array is longer than `<n>` (strictly). |
| `maxlength:<n>`        | The string or array is shorter than `<n>` (strictly). |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | The new state after pressing the toggle of a conditional item. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The field. |

## n-form-group

A section with a header and a body for form items.

With `collapse` set, pressing the header toggles `v-model`, which shows or hides the body. The press is caught on the whole header, so a button in the `action` slot toggles the group too. Without `collapse` the header does nothing. The look comes from `kind`, or from the `kind` of the surrounding `n-form` when the group has none. Inside an `n-form-frame` the group appears as a link in the frame's side menu.

### Props

| Prop          | Type               | Default       | Description |
| ------------- | ------------------ | ------------- | ----------- |
| `v-model`     | `boolean`          | `true`        | Whether the body is open, bound as `modelValue`. Only used with `collapse`. |
| `label`       | `string`           | `null`        | Title in the header. |
| `icon`        | `string`           | `''`          | Icon class shown before the title, such as `fa fa-user`. |
| `collapse`    | `boolean`          | `false`       | Makes the group collapsible and shows an arrow in the header. |
| `kind`        | `string`           | `null`        | `classic` or `fieldset`. Without it the `kind` of the parent `n-form` applies (`'classic'` by default). |
| `grid`        | `string \| number` | `null`        | Lays out the body as an `n-grid` with this gap in pixels (`5`, `10`, `15`, `20`, `25` or `30`). Give the items `col-*` classes, such as `col-6-12`. |
| `align`       | `string`           | `null`        | Adds the class `n-form-group--<align>`. No styles use it in the current code. |
| `native-type` | `string`           | `'div'`       | Tag name of the rendered element, such as `fieldset`. |
| `name`        | `string`           | `Hash.uuid()` | Declared, but not read by the component in the current code. |

### Events

| Event               | Payload   | Description |
| ------------------- | --------- | ----------- |
| `update:modelValue` | `boolean` | The new open state after a press on the header. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The form items in the body. |
| `action`  | Content on the right side of the header, such as buttons. |

## n-form-bag

A list of all error messages of the surrounding `n-form`, grouped by item.

The bag renders nothing while there are no messages. It lists only messages whose `prop` belongs to an `n-form-item` in the form, with the item's label and a locate icon. Pressing an entry scrolls to the item, opening any tab, collapse item or form group around it, and closes a surrounding `n-popover`. It must sit inside an `n-form`. It has no props.

## n-form-frame

A two-column layout for long forms: a side menu with one link per `n-form-group` inside it, and a scrolling body.

Pressing a link scrolls the body to that group. The menu shows the group's `icon` and `label`. Give the frame a height, as both columns scroll on their own. The search field at the top of the menu does not filter the links in the current code.

### Props

| Prop          | Type      | Default        | Description |
| ------------- | --------- | -------------- | ----------- |
| `placeholder` | `string`  | `'Search ...'` | Placeholder of the search field in the menu. |
| `show-search` | `boolean` | `false`        | Declared, but not read: the search field always shows. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-form-group` sections. |