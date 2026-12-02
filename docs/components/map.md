# Map

A Google Map with markers. `n-map` draws the map and each `n-map-marker` inside it places one marker, which can be dragged to pick a position.

```html
<n-map :lat="53.5511" :lng="9.9937" :zoom="8">
    <n-map-marker v-model:lat="lat" v-model:lng="lng" drag />
</n-map>
```

## Examples

The map needs the Google Maps JavaScript API, so this page shows the code without a live demo. Load the API with your own key before the map mounts; `n-map` reads `google.maps` from the global scope.

```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
```

### Basic map

See the props, events and slots of [`n-map`](#n-map) and [`n-map-marker`](#n-map-marker)

`lat`, `lng` and `zoom` centre the map. The marker is bound with `v-model:lat` and `v-model:lng` and `drag` lets the user move it, so the two inputs show the picked position.

```html
<n-form>
    <div class="demo-options">
        <n-form-item label="Latitude">
            <n-input v-model="marker.lat" :disabled="true" />
        </n-form-item>
        <n-form-item label="Longitude">
            <n-input v-model="marker.lng" :disabled="true" />
        </n-form-item>
    </div>
    <div class="demo-display">
        <n-map :lat="53.5511" :lng="9.9937" :zoom="8">
            <n-map-marker v-model:lat="marker.lat" v-model:lng="marker.lng" drag />
        </n-map>
    </div>
</n-form>
```

```js
const marker = reactive({
    lat: 53.5511, lng: 9.9937,
});
```

## n-map

A Google Map centred on `lat` and `lng`.

The map is created once, when the component mounts, from the initial `lat`, `lng` and `zoom`; later changes to these props do not move the map. It is as wide as its container, and its height is 56% of its width. Without `google.maps` in the global scope the map throws an error when it mounts. Markers must be inside it when it mounts, because markers added later are never placed on the map.

### Props

| Prop   | Type     | Default | Description |
| ------ | -------- | ------- | ----------- |
| `lat`  | `number` | `0`     | Latitude of the map centre. |
| `lng`  | `number` | `0`     | Longitude of the map centre. |
| `zoom` | `number` | `15`    | Google Maps zoom level. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | The `n-map-marker` elements. |

## n-map-marker

One marker on the parent `n-map`.

The marker renders nothing visible itself. When it moves, it waits 500 ms and then emits `update:lat` and `update:lng`. Changing `lat` or `lng` from outside moves the marker. When the default slot has content, its HTML is copied once at mount into an info window that opens when the marker is clicked.

### Props

| Prop      | Type      | Default | Description |
| --------- | --------- | ------- | ----------- |
| `lat`     | `number`  | `0`     | Latitude of the marker. Use `v-model:lat` to get the dragged position back. |
| `lng`     | `number`  | `0`     | Longitude of the marker. Use `v-model:lng` to get the dragged position back. |
| `drag`    | `boolean` | `false` | Lets the user drag the marker. |
| `options` | `object`  | `{}`    | Extra options for the Google Maps marker, such as `title`, or `style` to pick a marker style registered with pico-js `Map.setMarkerStyle()`. `lat`, `lng` and `draggable` in it are overwritten by the props. Read once, when the marker is created. |

### Events

| Event        | Payload  | Description |
| ------------ | -------- | ----------- |
| `update:lat` | `number` | The latitude after the marker has moved. |
| `update:lng` | `number` | The longitude after the marker has moved. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | HTML for the info window that opens on click. |

### Methods

| Method             | Description |
| ------------------ | ----------- |
| `address(address)` | Moves the marker to the geocoded `address` string. Call it through a template ref. In the current code the marker moves, but the follow-up call that should focus the map throws an error. |