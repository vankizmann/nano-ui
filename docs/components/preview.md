# Preview

A tile that previews a file: an image, a video or any other file, shown by its type and name. A click opens the file in a full screen lightbox.

```html
<n-preview :file="url" style="width: 300px; height: 200px;" />
```

## Example

::: demo preview/basic
:::

## n-preview

A file tile that opens a lightbox on click.

The type comes from the file extension (or the `name` of a `File` object): `jpg`, `jpeg`, `gif`, `svg`, `png` and `bmp` are images; `mp4`, `webm`, `mov` and YouTube or Vimeo links are videos. Every other file shows its MIME type and name, and in the lightbox a download link. The tile shows `thumb` when given, otherwise `file`; the lightbox always shows `file`. A video file without an image `thumb` shows its MIME type and name in the tile, because only types in `preview-types` render there.

Previews that share a `group` form one lightbox gallery: the arrow keys and the arrow buttons step through them in `index` order, and Escape closes it.

### Props

| Prop            | Type       | Default            | Description |
| --------------- | ---------- | ------------------ | ----------- |
| `file`          | `any`      | `null`             | The file: a URL string, or a `File` or `Blob`. Images from a `File` are read as data URLs. |
| `thumb`         | `any`      | `null`             | A separate file for the tile, such as a poster image for a video. |
| `title`         | `string`   | `null`             | A caption shown on the tile. |
| `fit`           | `string`   | `'contain'`        | How an image fills the tile: `contain` or `cover`. |
| `preview`       | `boolean`  | `true`             | Opens the lightbox on click and shows the hover icon. |
| `preview-types` | `array`    | `['text', 'image']` | File types that render in the tile; others fall back to the file info. Only applies while `preview` is on. |
| `group`         | `string`   | a random UUID      | Lightbox gallery name. Previews with the same group are browsable together. |
| `index`         | `number`   | `null`             | Position in the group. Without it, previews are ordered by mount order. |
| `show-path`     | `boolean`  | `true`             | Shows the file name for files that are not images or videos. |
| `show-link`     | `boolean`  | `true`             | Shows a download link in the lightbox for files given as a URL. |
| `link-text`     | `string`   | `'Download file'`  | Text of the download link, passed through `Locale.trans`. |
| `load`          | `boolean`  | `false`            | Adds the `n-load` class for a loading state. |
| `size`          | `string`   | `null`             | `xs`, `sm`, `md`, `lg` or `xl`. Without it the base size applies. |
| `type`          | `string`   | `null`             | Colour type: `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `default`. |
| `theme`         | `string`   | `null`             | Adds an `n-theme-<name>` class. |
| `mime`          | `string`   | `null`             | Declared, but not read by the component in the current code; the MIME type always comes from the file name. |
| `force-file`    | `boolean`  | `false`            | Declared, but not read by the component in the current code. |

### Events

| Event   | Payload | Description |
| ------- | ------- | ----------- |
| `focus` | —       | The lightbox stepped to this preview with the arrow keys or buttons. Not fired when the lightbox opens. |