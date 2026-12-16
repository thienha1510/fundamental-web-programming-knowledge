import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

if (!process.argv[2]) throw new Error('Pass the generated integrated Pages directory.');
const directory = resolve(process.argv[2]);
const html = await readFile(join(directory, 'index.html'), 'utf8');
const api = /<meta name="wf-pages-api" content="([^"]+)">/.exec(html)?.[1];
assert.ok(api, 'Generated learner portal must declare its API');
assert.equal(new URL(api).protocol, 'https:');
assert.match(html, /<meta name="web-foundations-managed" content="true">/);
assert.match(html, /Người thực hiện: Nguyễn Thiên Hà - VNGGames/);
for (const [, href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
  const link = new URL(href, 'https://pages.example/learning/');
  assert.ok(!/(?:^|\/)(?:admin|dashboard)(?:\/|\.|$)/i.test(link.pathname) && link.searchParams.get('role') !== 'admin',
    'Learner portal must not link to administration: ' + href);
}
const admin = await readFile(join(directory, 'admin/index.html'), 'utf8');
assert.ok(admin.includes(api), 'Both portals must use the same API');
assert.match(admin, /dashboard\.js/);
assert.ok((await stat(join(directory, 'admin/assets/pages-session.js'))).isFile());
console.log('Integrated Pages artifact: account API, learner-only navigation, shared footer and separate admin route passed.');
