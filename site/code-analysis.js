import { parse, parseExpression } from './vendor/parser.js';

const options = { sourceType: 'module', plugins: ['jsx'], errorRecovery: false };
const ignored = new Set(['start', 'end', 'loc', 'extra', 'comments', 'errors', 'leadingComments', 'trailingComments', 'innerComments', 'tokens']);

export function nodes(root, predicate) {
  const found = [];
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (node.type && predicate(node)) found.push(node);
    for (const [key, value] of Object.entries(node)) if (!ignored.has(key)) visit(value);
  }
  visit(root);
  return found;
}
export const any = (root, predicate) => nodes(root, predicate).length > 0;
export const name = node => node?.name ?? node?.value;
export const property = (node, key) => node?.properties?.find(p => name(p.key) === key)?.value;

function canonical(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map(canonical);
  const result = {};
  for (const key of Object.keys(node).sort()) {
    if (ignored.has(key) || key === 'shorthand') continue;
    result[key] = canonical(node[key]);
  }
  if (node.type === 'ArrayPattern') result.type = 'ArrayExpression';
  if (node.type === 'ObjectPattern') result.type = 'ObjectExpression';
  // Order is irrelevant for explicit JSX props and unique plain object keys.
  // Never reorder spreads, duplicate keys, methods or computed properties.
  const key = node.type === 'JSXOpeningElement' ? 'attributes'
    : ['ObjectExpression', 'ObjectPattern'].includes(node.type) ? 'properties' : null;
  const values = key && node[key];
  if (values?.every(p => key === 'attributes' ? p.type === 'JSXAttribute'
    : p.type === 'ObjectProperty' && !p.computed) &&
      new Set(values.map(p => name(p.name ?? p.key))).size === values.length) {
    result[key].sort((a, b) => String(name(a.name ?? a.key)).localeCompare(String(name(b.name ?? b.key))));
  }
  return result;
}
const patterns = new Map();
export function expression(node, code) {
  if (!patterns.has(code)) patterns.set(code, canonical(parseExpression(code, options)));
  return JSON.stringify(canonical(node)) === JSON.stringify(patterns.get(code));
}
export const hasExpression = (root, code) => any(root, node => expression(node, code));
export const call = (root, code) => nodes(root, n => n.type === 'CallExpression' && expression(n.callee, code));
export const returns = (root, code) => any(root, n => n.type === 'ReturnStatement' && expression(n.argument, code));
export const directive = (root, value) => root?.directives?.some(d => d.value.value === value) ?? false;
export const imports = (root, source, imported) => root.body.some(n => n.type === 'ImportDeclaration' && n.source.value === source &&
  n.specifiers.some(s => imported === 'default' ? s.type === 'ImportDefaultSpecifier' : name(s.imported) === imported));

export function exported(root, target = 'default') {
  const declaration = root.body.find(n => target === 'default' ? n.type === 'ExportDefaultDeclaration'
    : n.type === 'ExportNamedDeclaration' && (n.declaration?.id?.name === target ||
      n.declaration?.declarations?.some(d => d.id.name === target)));
  let value = declaration?.declaration;
  if (value?.type === 'VariableDeclaration') return value.declarations.find(d => d.id.name === target)?.init;
  const specifier = root.body.flatMap(n => n.type === 'ExportNamedDeclaration' ? n.specifiers : [])
    .find(s => name(s.exported) === target);
  const local = value?.type === 'Identifier' ? value.name : specifier?.local?.name;
  if (local) {
    value = root.body.find(n => n.id?.name === local) ??
      root.body.flatMap(n => n.type === 'VariableDeclaration' ? n.declarations : []).find(n => n.id.name === local)?.init;
  }
  return value;
}
export const fn = (root, target = 'default', async = false) => {
  const value = exported(root, target);
  return ['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'].includes(value?.type) && (!async || value.async);
};
export const variable = (root, id, init) => any(root, n => n.type === 'VariableDeclarator' &&
  expression(n.id, id) && expression(n.init, init));

export function jsx(root, tag, attributes = {}, content) {
  let targets = root;
  if (['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'].includes(root?.type)) {
    targets = [];
    function collect(node) {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) { node.forEach(collect); return; }
      if (node.type === 'ReturnStatement') { targets.push(node.argument); return; }
      if (['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'].includes(node.type)) return;
      for (const [key, value] of Object.entries(node)) if (!ignored.has(key)) collect(value);
    }
    if (root.body.type === 'BlockStatement') collect(root.body); else targets.push(root.body);
  }
  return nodes(targets, node => {
    if (node.type !== 'JSXElement' || node.openingElement.name.name !== tag) return false;
    const attrs = node.openingElement.attributes;
    if (!Object.entries(attributes).every(([key, value]) => {
      const attr = attrs.find(a => a.type === 'JSXAttribute' && a.name.name === key);
      if (!attr) return false;
      if (value === true) return !attr.value || expression(attr.value.expression, 'true');
      if (value.startsWith('{')) return expression(attr.value?.expression, value.slice(1, -1));
      return (attr.value?.value ?? attr.value?.expression?.value) === value;
    })) return false;
    if (content === undefined) return true;
    if (content.startsWith('{')) return node.children.some(c => c.type === 'JSXExpressionContainer' && expression(c.expression, content.slice(1, -1)));
    return node.children.filter(c => c.type === 'JSXText').map(c => c.value).join(' ').trim().replace(/\s+/g, ' ') === content;
  });
}

export function analyze(source) {
  const parsed = parse(source, options);
  return { root: parsed.program, comments: parsed.comments };
}

export function normalizeTerminal(source) {
  // The .cmd launchers are equivalent on Windows; do not rewrite quoted text.
  return source.replace(/\r\n?/g, '\n').split('\n').map(line => line.trim()
    .replace(/^(npm|npx)\.cmd\b/i, '$1').replace(/^#.*$/, '')).filter(Boolean).join('\n');
}

export function inspectCommands(source, title) {
  const commands = normalizeTerminal(source).split('\n').map(line => (line.match(/"[^"]*"|'[^']*'|\S+/g) ?? [])
    .filter(token => token !== '&').map(token => token.replace(/^(["'])(.*)\1$/, '$2')))
    .map(tokens => tokens.map((token, index) => index === 0 ? token.split(/[\\/]/).at(-1).replace(/\.(?:cmd|exe)$/i, '') : token));
  const at = (...expected) => commands.findIndex(tokens => JSON.stringify(tokens) === JSON.stringify(expected));
  const version = tool => commands.some(tokens => tokens[0] === tool && tokens.length === 2 && ['-v', '--version'].includes(tokens[1]));
  if (['Kiểm tra công cụ', 'Kiểm tra Node và npm'].includes(title)) return [version('node'), version('npm')];
  if (title === 'Tạo và chạy ứng dụng') return [
    commands.some(tokens => tokens[0] === 'npx' && tokens[1] === 'create-next-app@16' &&
      tokens.slice(2).includes('learn-web') && tokens.slice(2).every(t => ['learn-web', '--use-npm'].includes(t))),
    at('cd', 'learn-web') >= 0 && at('npm', 'run', 'dev') > at('cd', 'learn-web'),
  ];
  if (title === 'Kiểm tra trước khi chạy bản build') return [at('npm', 'ci') >= 0,
    at('npm', 'run', 'build') > at('npm', 'ci') && at('npm', 'run', 'start') > at('npm', 'run', 'build')];
  if (title === 'Kết nối PostgreSQL bằng psql') {
    const tokens = commands.find(tokens => tokens[0] === 'psql') ?? [];
    const flag = key => tokens[tokens.indexOf(key) + 1];
    return [flag('-h') === 'localhost' && flag('-p') === '5432', flag('-U') === 'postgres' && flag('-d') === 'postgres'];
  }
  return null;
}
