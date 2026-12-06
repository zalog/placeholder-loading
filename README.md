# Placeholder loading

Simple and flexible, CSS-only, content placeholder loading animation.

## Demo

<https://zalog.ro/placeholder-loading/>

Take a look at these examples, but keep in mind that it's flexible enough to play with elements as you need.

You can change the order, add an avatar or an image, change text bar sizes, etc.

<p align="center">
    <img src="docs/imgs/placeholder-loading-demo-1.gif" alt="Placeholder with a picture and text lines">
</p>

<p align="center">
    <img src="docs/imgs/placeholder-loading-demo-2.gif" alt="Two placeholder cards, each with a picture, text lines and an avatar">
</p>

<p align="center">
    <img src="docs/imgs/placeholder-loading-demo-3.gif" alt="Placeholder with a picture, an avatar next to text lines, and more text lines">
</p>

## Installing

### Via npm

```sh
npm install placeholder-loading
```

With Sass:

```scss
@use "placeholder-loading/src/scss/placeholder-loading";
```

If your Sass setup does not look in `node_modules`, adjust the path.

To change the variables, pass them with `with()`:

```scss
@use "placeholder-loading/src/scss/placeholder-loading" with (
    $ph-bg: #222,
    $ph-color: #555
);
```

Available variables and their defaults:

```scss
$ph-direction:            ltr !default;
$ph-bg:                   #fff !default;
$ph-color:                #ced4da !default;
$ph-border:               1px solid color.scale($ph-bg, $lightness: -10%) !default;
$ph-border-radius:        2px !default;

$ph-cols:                 12 !default;
$ph-cols-remove-odd:      false !default;
$ph-gutter:               30px !default;
$ph-spacer:               15px !default;

$ph-avatar-border-radius: 50% !default;

$ph-animation-duration:   0.8s !default;
```

Without Sass, use the built file `placeholder-loading/dist/css/placeholder-loading.min.css`.

### Via cdn

- <https://unpkg.com/placeholder-loading/dist/css/placeholder-loading.min.css>
- or <https://cdn.jsdelivr.net/npm/placeholder-loading/dist/css/placeholder-loading.min.css>

```html
<head>
    <link rel="stylesheet" href="https://unpkg.com/placeholder-loading/dist/css/placeholder-loading.min.css">
</head>
```

## Usage

A simple HTML markup looks like this:

```html
<div class="ph-item">
    <div class="ph-col-12">
        <div class="ph-picture"></div>
        <div class="ph-row">
            <div class="ph-col-6 ph-big"></div>
            <div class="ph-col-4 ph-empty ph-big"></div>
            <div class="ph-col-2 ph-big"></div>
            <div class="ph-col-4"></div>
            <div class="ph-col-8 ph-empty"></div>
            <div class="ph-col-6"></div>
            <div class="ph-col-6 ph-empty"></div>
            <div class="ph-col-12"></div>
        </div>
    </div>
</div>
```

- grid classes: `.ph-col-1` to `.ph-col-12`

- set `$ph-cols-remove-odd: true` to keep only the even grid classes (`.ph-col-2`, `.ph-col-4`, etc.) and get a smaller CSS file

- elements inside: `.ph-avatar` and `.ph-picture`

- use `.ph-big` for a bigger text line, or `.ph-row.ph-big` to make every line in the row bigger

- use `.ph-empty` inside `.ph-row` for a blank space

- the older names `.big` and `.empty` still work, but will be removed in version 2.0.0

- use `.ph-center` to center content, see [Centered content](#centered-content)

### Centered content

Add `.ph-center` to `.ph-item` to center its columns, and to `.ph-row` to center its text lines. This example has a centered avatar with two centered text lines below it:

```html
<div class="ph-item ph-center">
    <div class="ph-col-2">
        <div class="ph-avatar"></div>
    </div>
    <div class="ph-col-12">
        <div class="ph-row ph-center">
            <div class="ph-col-6 ph-big"></div>
            <div class="ph-col-10"></div>
        </div>
    </div>
</div>
```

Two short text lines that fit next to each other stay on the same line. To keep them on separate lines, put empty columns on both sides of each one instead of using `.ph-center`, for example `.ph-col-4.ph-empty`, `.ph-col-4`, `.ph-col-4.ph-empty`.

### Inside a flex container

The placeholder has no content of its own, so inside a flex container (`display: flex`) it can shrink until it looks missing. Give a width to `.ph-item`, or to the element that wraps it, for example `width: 100%`.

### Reduced motion

The animation is turned off for users who ask their system for reduced motion (`prefers-reduced-motion: reduce`). The placeholder stays visible, without the moving light.

## Built With

- [Sass](https://sass-lang.com/)
- [Node.js](https://nodejs.org/)
- [postcss](https://github.com/postcss/postcss)
- [autoprefixer](https://github.com/postcss/autoprefixer)
- [cssnano](https://github.com/cssnano/cssnano)

## Development

```sh
npm install
npm start       # builds dist, then rebuilds it when src changes; open dist/index.html
npm run build   # builds dist once
npm run lint    # lints the SCSS files
```

## Contributing

Issues and pull requests are welcome. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

Before opening a pull request, run `npm run lint` and `npm run build`. Do not commit the `dist` folder, it is built on release.

## Versioning

We use [SemVer](https://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/zalog/placeholder-loading/tags).

## Authors

- **Catalin Zalog** - *Initial work* - [zalog.ro](https://zalog.ro/)

See also the list of [contributors](https://github.com/zalog/placeholder-loading/contributors) who participated in this project.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
