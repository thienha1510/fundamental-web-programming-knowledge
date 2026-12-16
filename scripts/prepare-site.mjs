import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { zipSync, strToU8 } from 'fflate';

const project = fileURLToPath(new URL('../', import.meta.url));
await build({
  entryPoints: [join(project, 'scripts/parser-entry.mjs')],
  outfile: join(project, 'site/vendor/parser.js'),
  bundle: true, format: 'esm', platform: 'browser', minify: true,
  legalComments: 'eof',
});
await copyFile(join(project, 'node_modules/@babel/parser/LICENSE'), join(project, 'site/vendor/parser.LICENSE'));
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
const projectFiles = {};
await mkdir(join(project, 'site/downloads'), { recursive: true });
for (const example of ['html-css', 'javascript', 'next-study', 'node-postgres', 'postgresql']) {
  const entries = {};
  projectFiles[example] = {};
  async function collect(directory, relative = '') {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (['node_modules', '.next', 'test-results', '.git'].includes(entry.name)) continue;
      const path = relative + entry.name;
      if (entry.isDirectory()) { await collect(join(directory, entry.name), path + '/'); continue; }
      if (entry.name.startsWith('.') && !['.env.example', '.gitignore'].includes(entry.name)) continue;
      if (!/\.(?:js|jsx|mjs|sql|json|md|css|html)$/.test(entry.name) && !['.env.example', '.gitignore'].includes(entry.name)) continue;
      const content = await readFile(join(directory, entry.name), 'utf8');
      entries[example + '/' + path] = strToU8(content);
      if (entry.name !== 'package-lock.json') projectFiles[example][path] = content;
    }
  }
  await collect(join(project, 'examples', example));
  await writeFile(join(project, 'site/downloads', example + '.zip'), zipSync(entries));
}
await writeFile(join(project, 'site/vendor/project-files.js'), 'export const projectFiles = ' + JSON.stringify(projectFiles) + ';\n');
console.log('Website ready in site/');
