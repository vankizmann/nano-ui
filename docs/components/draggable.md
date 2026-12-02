# Draggable

A virtualised list or tree whose items can be reordered by drag and drop, selected, expanded and moved between lists. `n-dropzone` is a plain area that accepts items dragged out of a list.

```html
<n-draglist v-model:items="items" style="height: 300px;">
    <template #default="{ item }">
        {{ item.title }}
    </template>
</n-draglist>
```

## Example

::: demo draggable/basic
:::

## n-draglist

A virtualised list or tree with drag and drop, selection and keyboard navigation.

The list never changes `items` in place: after a drop it emits `update:items` with a changed copy, so bind it with `v-model:items`. Children are read from `child-prop`, which makes the list a tree; collapsed children are hidden until their parent's id is in `expanded`. `selected`, `expanded` and `cascade` hold ids (the `unique-prop` value), `current` holds the item itself. Changing `items` clears the selection. The arrow keys move `current` while the list has focus.

Items can be dropped before, inside or after another item, or appended to the list. Dragging between two lists works when the target list's `allow-groups` contains a name from the source list's `group`. Both default to the list's own id, so a list only accepts its own items until you set them.

### Props

| Prop               | Type                  | Default        | Description |
| ------------------ | --------------------- | -------------- | ----------- |
| `items`            | `array`               | `[]`           | The items, as objects. Use `v-model:items` to receive the order after a drop. |
| `current`          | `object`              | `null`         | The current item, highlighted and set on click. Use `v-model:current`. |
| `selected`         | `array`               | `[]`           | Ids of the selected items. Use `v-model:selected`. |
| `expanded`         | `array`               | `[]`           | Ids of the expanded items in a tree. Use `v-model:expanded`. |
| `cascade`          | `array`               | `[]`           | Ids from the root down to the current item. When set on mount, the last id becomes `current`. Use `v-model:cascade`. |
| `group`            | `array`               | `null`         | Drag group names of this list. Without it the list uses its own id. |
| `allow-groups`     | `array`               | `null`         | Drag groups this list accepts drops from. Without it, the value of `group`. |
| `unique-prop`      | `string`              | `'id'`         | The property that identifies an item. |
| `child-prop`       | `string`              | `'children'`   | The property that holds an item's children. |
| `item-height`      | `number`              | `32`           | Height of a row in pixels. |
| `item-width`       | `number`              | `120`          | Width of an item in `grid` mode. |
| `item-offset`      | `number`              | `30`           | Indent per tree level in pixels. |
| `grid`             | `boolean`             | `false`        | Lays out the items as a grid (`n-draggrid`) instead of a list. |
| `safezone`         | `number \| Function`  | `0.6`          | The edge band of an item, as a share of its height, that drops before or after it; the middle drops inside. A function receives the height and returns the band in pixels. With `0.6` the bands overlap, so a drop lands before or after, and inside only on an expanded item. |
| `render-handle`    | `boolean`             | `false`        | Shows a drag handle. With it, only the handle starts a drag. |
| `render-expand`    | `boolean`             | `false`        | Shows an expand arrow for tree items. |
| `render-select`    | `boolean`             | `false`        | Shows a checkbox per item. Shift-click selects a range of top-level items. |
| `allow-current`    | `boolean`             | `true`         | Highlights the current item. |
| `allow-select`     | `boolean \| Function` | `true`         | Marks items whose checkbox is disabled. A function receives `{ value, item }` and is asked only once something is selected; items on another depth than the first selected item are always disabled. `false` has no effect in the current code. |
| `allow-drag`       | `boolean \| Function` | `true`         | Whether an item can be dragged. A function receives `{ value }`. |
| `allow-drop`       | `boolean \| Function` | `true`         | Whether a drop is allowed. A function receives `(node, target, mode)`: the dragged `{ value, item }`, the target `{ value, item }` or `null`, and `'before'`, `'inside'`, `'after'` or `'append'`. |
| `transform-drop`   | `Function`            | `null`         | Called with each dropped item before it is inserted; returns the item to insert. |
| `insert-node`      | `boolean`             | `true`         | Inserts dropped items into this list. With `false`, only `move` is emitted. |
| `remove-node`      | `boolean`             | `true`         | Removes items from this list when they are dropped elsewhere. |
| `item-skip`        | `boolean`             | `false`        | Ignores drops on items; only appending to the list is possible. |
| `root-skip`        | `boolean`             | `false`        | Ignores drops on the empty list area. |
| `scroll-portal`    | `boolean`             | `false`        | Passed to the inner `n-virtualbar`. |
| `empty-text`       | `string`              | `'No items'`   | Text shown when the list is empty. |
| `empty-props`      | `object`              | `{ inline: false }` | Props for the `n-empty-icon` shown when the list is empty. |
| `size`             | `string`              | `null`         | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`             | `string`              | `null`         | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. |

### Events

| Event               | Payload                 | Description |
| ------------------- | ----------------------- | ----------- |
| `update:items`      | `array`                 | A changed copy of `items` after a drop into or out of this list. |
| `update:current`    | `object`                | The new current item, after a click or an arrow key. |
| `update:selected`   | `array`                 | The new selected ids. |
| `update:expanded`   | `array`                 | The new expanded ids. |
| `update:cascade`    | `array`                 | The ids from the root to the new current item. |
| `move`              | `(id, ids, options)`    | After a drop into this list: the target item id (or the source list id when appending), the dropped ids, and `{ mode, group, items, item }` where `item` is the new parent. |
| `row-click`         | `(item, event)`         | An item was clicked. |
| `row-dblclick`      | `(item, event)`         | An item was double-clicked. |
| `node-click`        | `({ value, item }, event)` | Like `row-click`, with the tree node info in `value`. |
| `node-dblclick`     | `({ value, item }, event)` | Like `row-dblclick`, with the tree node info in `value`. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The content of one item. Scope: `{ value, item }`; `item` is your object, `value` holds `uid`, `depth`, `index`, `route`, `cascade`, `parent` and `childs` (number of children). |

## n-dropzone

An area that receives items dragged out of an `n-draglist`.

On drop it emits `update:item` with the first dropped item. The source list then removes the dropped items, unless `mode` is `'ignore'` or `'deny'` or the list has `:remove-node="false"`.

```html
<n-draglist v-model:items="items" :group="['files']">
    <template #default="{ item }">{{ item.title }}</template>
</n-draglist>

<n-dropzone v-model:item="picked" :allow-groups="['files']" mode="ignore">
    <template #default="item">
        {{ item ? item.title : 'Drop an item here' }}
    </template>
</n-dropzone>
```

### Props

| Prop           | Type                  | Default | Description |
| -------------- | --------------------- | ------- | ----------- |
| `item`         | `object`              | `null`  | The last dropped item. Use `v-model:item`. |
| `allow-groups` | `array`               | `null`  | Drag groups this zone accepts. Without it, only the zone's own id, so it accepts nothing until you set it. |
| `allow-drop`   | `boolean \| Function` | `true`  | Whether a drop is allowed. A function receives `(node, null, 'append')`. |
| `mode`         | `string`              | `null`  | Overrides the drop mode reported back to the source list. `'ignore'` keeps the items in the source list. |
| `size`         | `string`              | `null`  | `xs`, `sm`, `md`, `lg` or `xl`. |
| `type`         | `string`              | `null`  | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. |

### Events

| Event         | Payload  | Description |
| ------------- | -------- | ----------- |
| `update:item` | `object` | The first dropped item. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The zone content. The slot receives the current `item` (or `null`) as its argument. |