# Table

A data table with sortable, filterable and resizable columns, row selection, tree rows and drag and drop. It is built on `n-draglist`, so it renders only the visible rows and handles thousands of items. Define the columns with `n-table-column` children.

```html
<n-table v-model:items="items" style="height: 400px;">
    <n-table-column prop="name" label="Name" :sort="true" :filter="true" />
    <n-table-column prop="size" label="Size" />
</n-table>
```

## Examples

### Select rows

::: demo table/select
`render-select` shows a checkbox per row and a select-all checkbox in the header. The rows are a tree: `child-prop` names the property that holds a row's children.
:::

### Expand rows

::: demo table/expand
`render-expand` shows an expand arrow for tree rows, which opens and closes their children.
:::

### 2 000 rows

::: demo table/large
The table renders only the visible rows, so it stays fast with thousands of items. Wrap a large list in `markRaw()` so Vue does not make every row reactive.
:::

## n-table

A virtualised table whose columns come from `n-table-column` children.

The table does not sort or filter `items` itself. Clicking a sortable column header emits `sort` and updates `sort-prop` and `sort-dir`; applying a column filter emits `update:filter`. Sort or filter the items yourself, or load them from a server, in response. A right click on the header opens a menu to show or hide columns. Columns can be resized by dragging the header edges; the widths are kept inside the table.

Rows, selection, tree, keyboard and drag and drop behave as in [`n-draglist`](./draggable#n-draglist). The drag and drop props are passed through to it, except `allow-groups`, `current` and `selected` (see their rows).

### Props

| Prop             | Type                  | Default        | Description |
| ---------------- | --------------------- | -------------- | ----------- |
| `items`          | `array`               | `[]`           | The rows, as objects. Use `v-model:items` to receive the order after a drop. |
| `sort-prop`      | `string`              | `'id'`         | The property the table is sorted by; marks that column header. Use `v-model:sortProp`. |
| `sort-dir`       | `string`              | `'desc'`       | `asc` or `desc`. Use `v-model:sortDir`. |
| `filter`         | `array`               | `null`         | The active filters, one `{ property, type, value, operator }` per column. Use `v-model:filter`. |
| `visible`        | `array`               | `null`         | The `prop` names of the visible columns. Without it, the table picks them on mount from each column's `visible` and `breakpoint`. Use `v-model:visible`. |
| `item-height`    | `number`              | `32`           | Height of a row in pixels. |
| `item-offset`    | `number`              | `30`           | Indent per tree level in pixels. |
| `current`        | `object`              | `null`         | The current row. Updates come out through `update:current`, but the prop is not passed to the inner list, so setting it has no effect. |
| `selected`       | `array`               | `[]`           | Ids of the selected rows. Updates come out through `update:selected`, but the prop is not passed to the inner list, so setting it has no effect. |
| `expanded`       | `array`               | `[]`           | Ids of the expanded rows. Use `v-model:expanded`. |
| `cascade`        | `array`               | `[]`           | Ids from the root down to the current row. Use `v-model:cascade`. |
| `unique-prop`    | `string`              | `'id'`         | The property that identifies a row. |
| `child-prop`     | `string`              | `'children'`   | The property that holds a row's children. |
| `render-select`  | `boolean`             | `false`        | Shows a checkbox per row and a select-all checkbox in the header. |
| `render-expand`  | `boolean`             | `false`        | Shows an expand arrow for tree rows. |
| `render-handle`  | `boolean`             | `false`        | Shows a drag handle. With it, only the handle starts a drag. |
| `allow-current`  | `boolean`             | `true`         | Highlights the current row. |
| `allow-select`   | `boolean \| Function` | `true`         | See `n-draglist`. |
| `allow-drag`     | `boolean \| Function` | `true`         | Whether a row can be dragged. A function receives `{ value }`. |
| `allow-drop`     | `boolean \| Function` | `true`         | Whether a drop is allowed. A function receives `(node, target, mode)`. |
| `group`          | `array`               | `null`         | Drag group names. Without it the inner list uses its own id. |
| `allow-groups`   | `array`               | `null`         | Not passed to the inner list in the current code, so the table only accepts drops from its own `group`. |
| `safezone`       | `number \| Function`  | `0.6`          | Edge band that drops before or after a row. See `n-draglist`. |
| `transform-drop` | `Function`            | `null`         | Called with each dropped item before it is inserted. |
| `insert-node`    | `boolean`             | `true`         | Inserts dropped rows. With `false`, the inner list only emits `move`. |
| `remove-node`    | `boolean`             | `true`         | Removes rows that are dropped into another list. |
| `item-skip`      | `boolean`             | `false`        | Ignores drops on rows; only appending is possible. |
| `root-skip`      | `boolean`             | `false`        | Ignores drops on the empty table area. |
| `load`           | `boolean`             | `false`        | Adds the `n-load` class for a loading state. |
| `size`           | `string`              | `null`         | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`           | `string`              | `null`         | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. |

### Events

| Event               | Payload                    | Description |
| ------------------- | -------------------------- | ----------- |
| `update:items`      | `array`                    | A changed copy of `items` after a drop. |
| `update:current`    | `object`                   | The new current row. |
| `update:selected`   | `array`                    | The new selected ids. |
| `update:expanded`   | `array`                    | The new expanded ids. |
| `update:cascade`    | `array`                    | The ids from the root to the new current row. |
| `update:visible`    | `array`                    | The visible column props, on mount and after the header menu. |
| `update:sortProp`   | `string`                   | The new sort property, after a header click. |
| `update:sortDir`    | `string`                   | The new sort direction, after a header click. |
| `sort`              | `(prop, dir)`              | A sortable header was clicked. A new column starts with `asc`; the same column toggles. |
| `update:filter`     | `array`                    | The filters after Apply or Reset in a column filter. Only filters with a value are included. |
| `row-click`         | `(item, event)`            | A row was clicked. |
| `row-dblclick`      | `(item, event)`            | A row was double-clicked. |
| `node-click`        | `({ value, item }, event)` | Like `row-click`, with the tree node info in `value`. |
| `node-dblclick`     | `({ value, item }, event)` | Like `row-dblclick`, with the tree node info in `value`. |
| `filter`            | —                          | Declared, but never emitted in the current code. Use `update:filter`. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-table-column` elements. |

## n-table-column

Declares one table column: which property it shows, how it renders and whether it sorts and filters.

The column renders nothing itself. `type` picks the cell renderer and the filter form:

| Type       | Cell                                                                 | Filter |
| ---------- | -------------------------------------------------------------------- | ------ |
| `string`   | The value as text.                                                   | Text input; includes, excludes, equal or except. |
| `boolean`  | `true-text` or `false-text`.                                         | Same as `string`. |
| `datetime` | The value formatted with `datetime-format`.                          | Datepicker; exact date, before or after. |
| `image`    | An `n-preview` of the value; all images of the column form one lightbox gallery. | Same as `string`. |
| `option`   | The label of the value from `options`, or `undefined-text`.          | Checkboxes from `options`; includes or excludes. |
| `select`   | A checkbox. One row can be checked; the column's `v-model` holds that row. | Same as `string`. |
| `matrix`   | A checkbox per row for one bit of a bitmask. The column's `v-model` holds the rows with their masks. | Same as `string`. |

An unknown type renders as `string`.

### Props

| Prop              | Type                  | Default        | Description |
| ----------------- | --------------------- | -------------- | ----------- |
| `prop`            | `string`              | `null`         | The row property shown in the column. Dot paths work. Also the column's key in `visible`. |
| `label`           | `string`              | `null`         | The header text. |
| `type`            | `string`              | `'string'`     | Cell and filter type, see the table above. |
| `tooltip`         | `string`              | `null`         | A tooltip on the header. |
| `align`           | `string`              | `'left'`       | Adds an alignment class to header and cells: `left`, `center` or `right`. |
| `sort`            | `boolean`             | `false`        | Makes the header clickable for sorting. |
| `sort-prop`       | `string`              | `null`         | The property reported by `sort`. Without it, `prop`. |
| `filter`          | `boolean`             | `false`        | Shows a filter dropdown in the header. |
| `filter-prop`     | `string`              | `null`         | The `property` of this column's filter. Without it, `prop`. |
| `visible`         | `boolean`             | `true`         | Whether the column is visible when the table mounts without `visible`. |
| `breakpoint`      | `string \| number`    | `null`         | With it, the column is visible on mount only while the table is narrower than this width in pixels. |
| `width`           | `string \| number`    | `null`         | Flex basis of the column; a number is pixels. The column grows to fill the table. |
| `fixed-width`     | `number`              | `null`         | A fixed width in pixels. The column does not grow and cannot be resized. |
| `min-width`       | `number`              | `60`           | Minimum width in pixels. |
| `max-width`       | `number`              | `null`         | Maximum width in pixels. |
| `options`         | `object`              | `{}`           | Value-to-label map for `option` cells and filters. A function receiving the column also works. |
| `options-value`   | `string`              | `'$index'`     | Path of the option value; `$index` is the key in `options`. |
| `options-label`   | `string`              | `'$value'`     | Path of the option label; `$value` is the entry in `options`. |
| `true-text`       | `string`              | `'Yes'`        | Text for true values in `boolean` cells. Translated with `Locale.trans`. |
| `false-text`      | `string`              | `'No'`         | Text for false values in `boolean` cells. |
| `undefined-text`  | `string`              | `'Undefined'`  | Text for values without an option in `option` cells. |
| `datetime-format` | `string`              | `'LTSD'`       | Format for `datetime` cells, passed to pico-js `Now.format`. |
| `v-model`         | `any`                 | `null`         | For `select` columns the checked row; for `matrix` columns an array of rows holding the mask. |
| `disabled`        | `boolean \| Function` | `false`        | For `select` and `matrix` columns, a function receiving the row that returns `true` to disable its checkbox. |
| `data`            | `object`              | `null`         | Extra options. `select`: `{ allowUncheck }`. `matrix`: `{ matrix, prop, allowUncheck }`, the bit to toggle and the row property holding the mask (default `'matrix'`). `image`: `{ thumbProp }`, a row property used as thumbnail. |
| `uid`             | `string`              | `null`         | The column id. Without it, a random UUID. |
| `empty-text`      | `string`              | `'No items'`   | Declared, but not read by the column in the current code. |

### Events

| Event               | Payload | Description |
| ------------------- | ------- | ----------- |
| `update:modelValue` | `any`   | For `select` columns the checked row or `null`; for `matrix` columns the updated rows. |