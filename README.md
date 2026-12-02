<p align="center"><img width="170" src="https://github.com/vankizmann/nano-ui/blob/master/assets/nano-ui-dark.svg?raw=true" alt="nano-ui"></p>

<p align="center">
  <a href="https://www.npmjs.org/package/@kizmann/nano-ui">
    <img src="https://img.shields.io/npm/v/@kizmann/nano-ui.svg">
  </a>
  <a href="https://npmcharts.com/compare/@kizmann/nano-ui?minimal=true">
    <img src="https://img.shields.io/npm/dm/@kizmann/nano-ui.svg">
  </a>
  <br>
</p>

<p align="center">A Vue 3 component library optimized for desktop applications, with drag and drop in mind. <a href="https://vankizmann.github.io/nano-ui/">Read the docs</a></p>

<!-- #region installation -->
## Installation

```bash
npm install @kizmann/nano-ui
```

nano-ui depends on [@kizmann/pico-js](https://github.com/vankizmann/pico-js) and expects it on
`globalThis.pi`. The components draw their icons with [Font Awesome](https://fontawesome.com)
classes, so load Font Awesome as well.
<!-- #endregion installation -->

<!-- #region usage -->
## Browser usage

Load Vue, pico-js and nano-ui as scripts, together with the styles and a theme.

```html
<script src="https://unpkg.com/vue@3"></script>
<script src="https://unpkg.com/@kizmann/pico-js@2/dist/pico-js.browser.js"></script>
<script src="https://unpkg.com/@kizmann/nano-ui@3/dist/nano-ui.umd.cjs"></script>
<link rel="stylesheet" href="https://unpkg.com/@kizmann/nano-ui@3/dist/nano-ui.css">
<link rel="stylesheet" href="https://unpkg.com/@kizmann/nano-ui@3/dist/themes/default.css">
```

```js
App.use(nano.Install);
```

The components take their theme, base size and base colour from classes on an ancestor. Put them
on `<body>`, so popovers and modals that move there get them too.

```html
<body class="n-theme-light n-size-md n-type-primary">
```

## Builds

| File                  | Format                      | Use it for                                                       |
| --------------------- | --------------------------- | ---------------------------------------------------------------- |
| `dist/nano-ui.esm.js` | ES module (package default) | `import` in bundlers and `<script type="module">`; imports `vue` and `@kizmann/pico-js` |
| `dist/nano-ui.umd.cjs`| UMD                         | `require()`, AMD loaders and plain script tags; reads the globals `Vue` and `pi` and sets `nano` |

## Module usage

```js
import { Install } from "@kizmann/nano-ui";

App.use(Install);
```

```scss
@use "@kizmann/nano-ui/src/index.scss";
```

## Precompiled build

If your build does not use the Babel plugins from `babel.config.cjs`, point the package to the
precompiled build with an alias.

**webpack.config.js**

```js
module.exports = {
    resolve: {
        alias: {
            '@kizmann/nano-ui': '@kizmann/nano-ui/dist/nano-ui.esm.js'
        }
    }
}
```

**webpack.mix.js**

```js
mix.webpackConfig({
    resolve: {
        alias: {
            '@kizmann/nano-ui': '@kizmann/nano-ui/dist/nano-ui.esm.js'
        }
    }
});
```

## VS Code autocomplete

With the alias from above, VS Code needs a path in `jsconfig.json` to find the sources for
autocomplete.

```json
{
    "compilerOptions": {
        "paths": {
            "@kizmann/nano-ui": ["node_modules/@kizmann/nano-ui/src/index.esm.ts"]
        }
    }
}
```
<!-- #endregion usage -->

## Demo

[See every component on one page](https://vankizmann.github.io/nano-ui/demos/overview.html)