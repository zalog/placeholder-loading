import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, watch, writeFileSync } from 'node:fs';
import autoprefixer from 'autoprefixer';
import browserSync from 'browser-sync';
import cssnano from 'cssnano';
import postcss from 'postcss';
import { compile } from 'sass';

const src = 'src';
const dist = 'dist';
const cssDir = `${dist}/css`;
const scssFile = `${src}/scss/placeholder-loading.scss`;
const cssFile = `${cssDir}/placeholder-loading.css`;
const minCssFile = `${cssDir}/placeholder-loading.min.css`;

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const banner = [
    '/**',
    ` * ${pkg.name} v${pkg.version}`,
    ` * Author: ${pkg.author}`,
    ` * License: ${pkg.license}`,
    ' **/',
    '',
].join('\n');

const copyHtml = () => {
    readdirSync(src)
        .filter((file) => file.endsWith('.html'))
        .forEach((file) => copyFileSync(`${src}/${file}`, `${dist}/${file}`));
};

const buildCss = async () => {
    const { css } = compile(scssFile);
    const prefixed = await postcss([autoprefixer()]).process(css, { from: scssFile, to: cssFile });
    const minified = await postcss([cssnano()]).process(prefixed.css, { from: cssFile, to: minCssFile });

    writeFileSync(cssFile, banner + prefixed.css);
    writeFileSync(minCssFile, banner + minified.css);
};

const build = async () => {
    const start = Date.now();

    mkdirSync(cssDir, { recursive: true });
    copyHtml();
    await buildCss();

    console.log(`Built ${dist} in ${Date.now() - start} ms`);
};

rmSync(dist, { recursive: true, force: true });
await build();

if (process.argv.includes('--watch')) {
    let timer;

    watch(src, { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => build().catch((error) => console.error(error.message)), 100);
    });

    browserSync.create().init({
        server: dist,
        files: `${dist}/**/*`,
        notify: false,
        ghostMode: false,
        open: false,
    });
}
