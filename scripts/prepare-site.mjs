import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const pglite = join(project, 'node_modules', '@electric-sql', 'pglite');
const pgliteTarget = join(project, 'site', 'vendor', 'pglite');
await mkdir(pgliteTarget, { recursive: true });

const libraryFiles = (await readdir(join(pglite, 'dist'))).filter(name =>
  name === 'index.js' || /^chunk-.+\.js$/.test(name) ||
  ['pglite.wasm', 'pglite.data', 'initdb.wasm'].includes(name));
await Promise.all(libraryFiles.map(name =>
  copyFile(join(pglite, 'dist', name), join(pgliteTarget, name))));
await copyFile(join(pglite, 'LICENSE'), join(pgliteTarget, 'LICENSE'));

const font = join(project, 'node_modules', '@fontsource', 'be-vietnam-pro');
const fontTarget = join(project, 'site', 'vendor', 'font');
const styles = [];
for (const weight of [400, 500, 600, 700, 800]) {
  const css = (await readFile(join(font, weight + '.css'), 'utf8'))
    .replace(/, url\([^)]*\.woff\) format\('woff'\)/g, '');
  styles.push(css);
  for (const match of css.matchAll(/url\(\.\/(files\/[^)]+)\)/g)) {
    const target = join(fontTarget, match[1]);
    await mkdir(dirname(target), { recursive: true });
    await copyFile(join(font, match[1]), target);
  }
}
await writeFile(join(fontTarget, 'type.css'), styles.join('\n'));
await copyFile(join(font, 'LICENSE'), join(fontTarget, 'LICENSE'));
console.log('Website ready in site/');
