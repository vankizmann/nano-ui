# Theming

nano-ui splits its styles in two: `dist/nano-ui.css` holds the layout of every component, and a
theme holds the colours and sizes. The package ships one theme, `dist/themes/default.css`, with a
light and a dark colour set.

## Light and dark

Every colour is a CSS custom property such as `--n-color-primary`, stored as comma separated RGB
values so it can be used with an alpha value: `rgba(var(--n-color-primary), 0.5)`. The colours
are set by a class, for an element and everything inside it:

| Class           | Colours   |
| --------------- | --------- |
| `n-theme-light` | Light set |
| `n-theme-dark`  | Dark set  |

Popovers, modals and notifications are moved to `<body>`, so put the class on `<body>` to theme
the whole app:

```js
document.body.classList.add('n-theme-light', 'n-size-md', 'n-type-primary');
```

These docs do the same: the light and dark switch in the top bar toggles the class on `<body>`,
so the demos follow it.

## Building a theme

A theme is a Sass file that forwards the component styles of `themes/default` and configures the
colour sets. `themes/default/example.scss` is the default theme and a good starting point:

```scss
@forward "@kizmann/nano-ui/themes/default/index";
@forward "@kizmann/nano-ui/themes/default/root/vars/sizes-default";

$color-primary: #2B70E3;

@use "@kizmann/nano-ui/themes/default/root/vars/colors-light" as theme-light with (
    $color-primary: $color-primary,
);

@use "@kizmann/nano-ui/themes/default/root/vars/colors-dark" as theme-dark with (
    $color-primary: $color-primary,
);

[class*="n-theme-"] {
    color: rgb(var(--n-color-text));
}

:root {
    @include theme-light.default();
}

.n-theme-light {
    @include theme-light.exports();
}

.n-theme-dark {
    @include theme-dark.exports();
}
```

`colors-light` and `colors-dark` take the base colours as `!default` variables, and derive the
gray scale and the shades from them:

| Variable            | Light default |
| ------------------- | ------------- |
| `$color-primary`    | `#2B70E3`     |
| `$color-secondary`  | `#C23399`     |
| `$color-success`    | `#42BD97`     |
| `$color-warning`    | `#ED9E5A`     |
| `$color-danger`     | `#DE4361`     |
| `$color-info`       | `#51BDD6`     |
| `$color-text`       | `#212121`     |
| `$color-foreground` | `#090b10`     |
| `$color-background` | `#ffffff`     |

`colors-light-bluish` and `colors-dark-bluish` are alternative colour sets with a blue tinted gray
scale.

## Types and sizes

Most components take a `type` (`primary`, `secondary`, `success`, `warning`, `danger`, `info`,
`default`) and a `size` (`xs`, `sm`, `md`, `lg`, `xl`). Both become classes on the root element,
such as `n-type-primary` and `n-size-lg`, and the theme styles them.

A component without a `size` or `type` takes them from the nearest ancestor with such a class. So
the app sets the defaults once, on `<body>`:

```html
<body class="n-theme-light n-size-md n-type-primary">
```

Without an `n-size-*` ancestor, components that have no `size` of their own have no dimensions.

Text sizes are in `rem`, so they follow the root font size: `md` is `1rem` and the other sizes
scale from it (`xs` 0.9, `sm` 0.95, `lg` 1.1, `xl` 1.2). The components are designed for a 14px
root (`html { font-size: 14px; }`). With the browser default of 16px everything comes out a size
larger. If your app needs a 16px root, override the text sizes instead, as these docs do:

```css
html:root {
    --n-size-default-xs-fnt: calc(0.9 * 14px);
    --n-size-default-sm-fnt: calc(0.95 * 14px);
    --n-size-default-md-fnt: 14px;
    --n-size-default-lg-fnt: calc(1.1 * 14px);
    --n-size-default-xl-fnt: calc(1.2 * 14px);
}
```