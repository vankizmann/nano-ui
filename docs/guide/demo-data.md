# Demo data

The examples in these docs import their option lists and sample records from `@demo-data` and return them from a computed property. That keeps each example short, but the shown source then only names a list, such as `Sizes`. This page lists what every name holds.

```vue
<script>
import { Sizes } from "@demo-data";

export default {

    computed: {

        sizes()
        {
            return Sizes;
        },

    },

};
</script>
```

`@demo-data` is an alias of the docs site and not part of the package. In your own app, write the list out or load it from wherever your data lives.

## Lists

| Name | Holds | Used on |
| ---- | ----- | ------- |
| `Sizes` | The five component sizes, for a Size option. | alert, button, cascader, checkbox, confirm, datepicker, datetimepicker, drawer, durationpicker, file, form, input, input-number, loader, modal, notify, paginator, popover, radio, rating, select, slider, switch, tabs, tags, textarea, timepicker, transfer |
| `Types` | The seven colour types, for a Type option. | alert, button, cascader, checkbox, confirm, datepicker, datetimepicker, durationpicker, file, input, input-number, loader, notify, paginator, radio, rating, select, slider, switch, tabs, textarea, timepicker, transfer |
| `Variants` | The colour types without `default`, for a row with one component per type. | alert, button, notify, switch |
| `Aligns` | The two alignments of forms, radio groups and checkbox groups. | checkbox, form, radio |
| `Triggers` | The two ways a popover or cascader opens. | cascader, popover |
| `Icons` | A few Font Awesome classes, for an Icon option. | alert, button, input |
| `DrawerPositions` | The sides a drawer slides in from. | drawer |
| `Positions` | Where an icon or label sits relative to the field or text. | button, input, tags |
| `Kinds` | The two looks of a form group. | form |
| `NativeTypes` | Native input types for `n-input`. | input |
| `NumberFormats` | Display formats for `n-input-number`. | input-number |
| `Counts` | Numbers by name, for the cascader Collapse option. | cascader |
| `Roles` | Options of the Role select in the basic form. | form |
| `Languages` | Options of the Language select in the form frame. | form |
| `Options` | Five plain options as value and label, for `n-select`. | select |
| `Users` | Options as objects with `id` and `name`, for `options-value` and `options-label`. | select, tabs |
| `CascaderOptions` | A three-level tree of `value`, `label` and `children`, for `n-cascader`. | cascader |
| `DurationOptions` | Durations in seconds, for `n-durationpicker`. | durationpicker |
| `TransferOptions` | Eight items with `id` and `label`, for `n-transfer`. | transfer |
| `Countries` | Eight items with `code` and `name`, for `n-transfer` with custom props. | transfer |
| `SliderSteps` | Explicit steps for `n-slider`. | slider |
| `SliderLabels` | One label per step in `SliderSteps`. | slider |
| `Tags` | Tags with `label`, `type` and `icon`, for `n-tags`. | tags |
| `Colors` | The numbers 1 to 19, for the colour tags. | tags |
| `PreviewFiles` | An image, a video and a document, for `n-preview`. | preview |
| `FormConfig` | A small form described as data, for `n-config`. | config |
| `NotifyPositions` | The six screen positions of a notification. | notify |
| `PopoverPositions` | The twelve positions of a popover relative to its target. | popover |
| `ScopeConfig` | A config that reads a limit from the scope and calls a scope method, for `n-config`. | config |
| `ResizerGroup` | The group name two resizers share to keep their widths in sync. | resizer |

## Values

<<< ../../.vitepress/theme/demo-data.ts#lists

## Rows

The table and virtual scroller examples need many rows, which two functions build.

| Name | Returns |
| ---- | ------- |
| `largeList(count)` | `count` items (10000 by default) with `id`, `name` and `image`. The same list is returned for the same `count`. |
| `chunkedList()` | The 16 German states as rows with `id`, `name`, `population`, `size`, `flag` and `cities`, split into two arrays. |