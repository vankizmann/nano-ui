# Performance

How long nano-ui takes to render a table, a tree and a select compared with
[Element Plus](https://element-plus.org) 2.14.8, the Vue 3 version of Element UI. Element Plus
has two versions of each: the classic components (`el-table`, `el-tree`, `el-select`) render every
row, the `-v2` components render only the visible rows, like nano-ui does for lists of more than
100 items.

## How it is measured

Each component is mounted in its own Vue app on an 800 × 400 pixel area. The time runs from
`mount()` until the first rows are in the DOM and the browser has painted them. Every case runs
once to warm up and then five times; the tables show the median. The select is measured twice:
rendering the closed field, and opening its dropdown until the options are painted.

- **Table**: four text columns (ID, name, email, city), `height: 400px`.
- **Tree**: one parent with nine children per ten items, everything expanded. nano-ui renders the
  tree with `n-draglist` and `child-prop`.
- **Select**: a list of `{ value, label }` options, nothing selected.

The numbers below come from Chrome 158 and Firefox 161, both headless, on macOS 14.8 with an Intel
Core i7-6820HQ, a laptop CPU from 2016: newer machines are faster, but the proportions stay. Each
cell shows Chrome / Firefox. About 17 ms, one frame, is the shortest time the method can measure.
Run it in your own browser at the [end of this page](#run-it-yourself).

## Table

Time until the first rows are painted, Chrome / Firefox.

| Rows  | `n-table`             | `el-table`              | `el-table-v2`   |
| ----- | --------------------- | ----------------------- | --------------- |
| 100   | 116 ms / 135 ms       | 123 ms / 133 ms         | 17 ms / 16 ms   |
| 500   | **71 ms / 76 ms**     | 519 ms / 500 ms         | 17 ms / 17 ms   |
| 2 500 | **319 ms / 238 ms**   | 2 782 ms / 2 981 ms     | 17 ms / 13 ms   |
| Rows in the DOM | all up to 100, then the visible ones (25) | all | the visible ones (9) |

## Tree

Time until the first nodes are painted, with every node expanded, Chrome / Firefox.

| Nodes | `n-draglist`          | `el-tree`               | `el-tree-v2`    |
| ----- | --------------------- | ----------------------- | --------------- |
| 100   | 24 ms / 24 ms         | 81 ms / 139 ms          | 17 ms / 22 ms   |
| 500   | **46 ms / 52 ms**     | 399 ms / 601 ms         | 17 ms / 19 ms   |
| 2 500 | **459 ms / 373 ms**   | 2 236 ms / 4 666 ms     | 17 ms / 58 ms   |
| Nodes in the DOM | all up to 100, then the visible ones (26) | all | the visible ones (18) |

## Select

Rendering the closed field, Chrome / Firefox.

| Options | `n-select`      | `el-select`             | `el-select-v2`  |
| ------- | --------------- | ----------------------- | --------------- |
| 100     | 17 ms / 20 ms   | 32 ms / 47 ms           | 18 ms / 25 ms   |
| 500     | 17 ms / 17 ms   | 137 ms / 1 332 ms       | 18 ms / 22 ms   |
| 2 500   | 17 ms / 8 ms    | 1 714 ms / 3 234 ms     | 18 ms / 22 ms   |

Opening the dropdown, Chrome / Firefox.

| Options | `n-select`      | `el-select`     | `el-select-v2`  |
| ------- | --------------- | --------------- | --------------- |
| 100     | 25 ms / 40 ms   | 16 ms / 16 ms   | 19 ms / 15 ms   |
| 500     | 20 ms / 17 ms   | 25 ms / 27 ms   | 18 ms / 14 ms   |
| 2 500   | 20 ms / 20 ms   | 82 ms / 70 ms   | 18 ms / 14 ms   |

`el-select` renders its options together with the field, so a long list makes the page slower to
load even when the dropdown is never opened. `n-select` and `el-select-v2` render them when the
dropdown opens.

## Drag and drop

| Component     | Drag and drop | Renders only the visible rows |
| ------------- | ------------- | ----------------------------- |
| `n-table`     | Yes: rows and tree levels, see [`allow-drag`](../components/table#n-table) | Yes, above 100 rows |
| `n-draglist`  | Yes: items and tree levels, see [Draggable](../components/draggable) | Yes, above 100 items |
| `el-table`    | No: only column widths can be dragged. Moving rows needs a library such as SortableJS. | No |
| `el-table-v2` | No | Yes |
| `el-tree`     | Yes: `draggable`, with `allow-drag` and `allow-drop` | No |
| `el-tree-v2`  | No: it has no `draggable`, only a `node-drop` event for native drops onto a node | Yes |

## Reading the results

- **Against the classic components** nano-ui is as fast at 100 rows and 5 to 12 times faster from
  500 rows on, because it stops rendering rows that are not visible. `el-table` and `el-tree` put
  every row into the DOM: 2 500 rows take 2 to 5 seconds.
- **Against the `-v2` components** nano-ui is slower from 500 items on. They render in constant
  time, while nano-ui still prepares every item before it renders the visible ones: at 2 500 items
  that takes 0.2 to 0.5 seconds for the table and the tree. The `-v2` components have no drag and
  drop, though.
- **Only nano-ui** combines drag and drop with rendering only the visible rows, in the table and
  in the tree.

## Run it yourself

The button runs the same benchmark in this browser and shows its own table. It loads Element Plus
first and takes about a minute, most of it for `el-table`, `el-tree` and `el-select` with 2 500
items; the page does not respond while a case renders.

<ClientOnly>
<Benchmark />
</ClientOnly>
