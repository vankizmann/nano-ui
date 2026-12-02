# Dragsort

A flat list whose rows move while you drag them. It renders every row inside an `n-scrollbar` instead of a virtual scroller, so rows can have any height.

```html
<n-dragsort v-model:items="items" style="height: 300px;">
    <template #default="{ item }">
        {{ item.title }}
    </template>
</n-dragsort>
```

## Example

::: demo dragsort/basic
While a row is dragged, the list shows the new order at once; the upper or lower half of the row under the cursor decides whether the dragged row goes before or after it. The drop writes the order to `v-model:items`. The rows have no fixed height: `render-collapse` adds a toggle that opens the `content` slot below a row, so open one or all and type into the note to change their height while sorting. Every third row has no details: its `content` slot renders nothing, so that row shows no toggle. `render-delete` adds a button that removes a row, after a confirm while `confirm-delete` is on.
:::

## n-dragsort

A flat list sorted by drag and drop, with the new order shown live. Each row has a handle on its left, and only the handle starts a drag.

Rows can be dragged only within the same list. The list never changes `items` in place: after a drop it emits `update:items` with a reordered copy, so bind it with `v-model:items`. Releasing the row outside the list keeps the last order the list showed. Pressing Esc, releasing outside the browser window or dropping on a place `allow-drop` denies puts the rows back.

### Props

| Prop              | Type                  | Default               | Description |
| ----------------- | --------------------- | --------------------- | ----------- |
| `items`           | `array`               | `[]`                  | The items, as objects. Use `v-model:items` to receive the order after a drop. |
| `unique-prop`     | `string`              | `'id'`                | The property that identifies an item. |
| `collapse`        | `array`               | `[]`                  | Ids of the rows whose `content` slot is open. Use `v-model:collapse`. |
| `render-collapse` | `boolean`             | `false`               | Shows a toggle on each row that opens the `content` slot below it; a double click on the row does the same. A row whose `content` slot renders nothing, for example through a `v-if`, gets no toggle. |
| `render-delete`   | `boolean`             | `false`               | Shows a delete button on each row. |
| `confirm-delete`  | `boolean`             | `false`               | Asks with a `Confirm` dialog before the delete button removes a row. |
| `delete-text`     | `string`              | `'Delete this item?'` | The question of that dialog. The default is translated with `Locale.trans()`. |
| `allow-drag`      | `boolean \| function` | `true`                | Whether a row can be dragged. A function receives `{ value, item }`. |
| `allow-drop`      | `boolean \| function` | `true`                | Whether the dragged row may go to a place. A function receives the dragged `{ value, item }`, the target `{ value, item }` (or `null` at the end of the list) and the mode: `before`, `after` or `append`. |
| `empty-text`      | `string`              | `'No items'`          | Text shown when there are no items. |
| `size`            | `string`              | `null`                | `xs`, `sm`, `md`, `lg` or `xl`. |
| `type`            | `string`              | `null`                | Colour type of the list. |

### Events

| Event             | Payload                  | Description |
| ----------------- | ------------------------ | ----------- |
| `update:items`    | `array`                  | The items in their new order, after a drop or a delete. |
| `update:collapse` | `array`                  | The open ids, after a toggle click or a delete. |
| `delete`          | `(id, item)`             | A row was removed with its delete button. |
| `move`            | `(id, { mode, target })` | A row was dropped: its id, the mode (`before`, `after` or `append`) and the id of the target row. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | One row. Receives `{ value, item }`: the row's position data and the item. |
| `content` | The block below an open row, with `render-collapse`. Receives `{ value, item }`. |