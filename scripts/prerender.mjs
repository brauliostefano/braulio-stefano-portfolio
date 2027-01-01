import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { render } from '../dist-ssr/entry-server.js';

const file = 'dist/index.html';
let html = readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';

if (!html.includes(marker)) throw new Error('Root marker not found in dist/index.html');

html = html.replace(
  /<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g,
  (_, href) => {
    const css = `dist/${href.replace(/^\.?\//, '')}`;
    const style = `<style>${readFileSync(css, 'utf8')}</style>`;
    rmSync(css);
    return style;
  },
);

writeFileSync(file, html.replace(marker, () => `<div id="root">${render()}</div>`));
rmSync('dist-ssr', { recursive: true, force: true });
