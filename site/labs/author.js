export const legacy = Symbol('original exercise');

export function script(title, instruction, signature, body, cases, hints) {
  return {
    kind: 'js', title, instruction, hints,
    starter: { js: signature + ' {\n  // Viết mã tại đây.\n}' },
    solution: { js: signature + ' {\n' + body.split('\n').map(line => '  ' + line).join('\n') + '\n}' },
    tests: cases.map(([expression, expected]) => ({ expression, expected })),
  };
}

export function art(title, instruction, html, initial, css, hints, width = 480) {
  return {
    kind: 'visual', title, instruction, hints, width,
    starter: { html, css: initial }, solution: { html, css: initial + '\n' + css },
  };
}

export function markup(title, instruction, starter, solution, checks, hints) {
  return {
    kind: 'structure', title, instruction, hints, format: 'html', filename: 'index.html',
    starter: { html: starter }, solution: { html: solution }, checks,
  };
}

export function files(title, instruction, filename, solution, checks, hints, starter = '') {
  const format = filename.endsWith('.css') ? 'css' : filename.endsWith('.sql') ? 'sql' : 'js';
  return { kind: 'structure', title, instruction, hints, filename, format,
    starter: { [format]: starter }, solution: { [format]: solution }, checks };
}

export function query(title, instruction, solution, columns, rows, hints) {
  return { kind: 'sql', title, instruction, hints,
    starter: { sql: '-- Viết truy vấn tại đây.\n' }, solution: { sql: solution },
    expected: { columns: columns.split(' '), rows } };
}
