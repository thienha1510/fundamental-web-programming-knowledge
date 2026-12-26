import { analyze, inspectCommands, normalizeTerminal } from './code-analysis.js';
import { semanticChecks } from './semantic-checks.js';

const XHTML = 'http://www.w3.org/1999/xhtml';
const artHeight = 280;
const background = [243, 246, 252];
const tags = new Set('a article aside b button caption code dd div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr i input label legend li main nav ol option p pre section select small span strong table tbody td textarea th thead tr u ul'.split(' '));
const attributes = new Set('class id style for name type value placeholder checked required disabled role aria-label title'.split(' '));

function copyMarkup(source, destination, document) {
  for (const node of source.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      destination.append(document.createTextNode(node.textContent));
    } else if (node.nodeType === Node.ELEMENT_NODE && tags.has(node.localName)) {
      const element = document.createElementNS(XHTML, node.localName);
      for (const attribute of node.attributes) {
        if (attributes.has(attribute.name) || (attribute.name === 'href' && attribute.value.startsWith('#'))) {
          element.setAttribute(attribute.name, attribute.value);
        }
      }
      copyMarkup(node, element, document);
      destination.append(element);
    }
  }
}

export async function drawArt(canvas, markup, css, width = 480) {
  const template = document.createElement('template');
  template.innerHTML = markup;
  const fragment = document.implementation.createDocument(XHTML, 'div');
  const stage = fragment.documentElement;
  stage.setAttribute('id', 'artboard');
  const stylesheet = fragment.createElementNS(XHTML, 'style');
  stylesheet.textContent =
    '#artboard { box-sizing: border-box; width: ' + width + 'px; height: ' + artHeight +
    'px; padding: 20px; overflow: hidden; background: rgb(' + background.join(',') +
    '); color: #15243d; font: 16px/1.4 Arial,sans-serif; }\n' +
    '*, *::before, *::after { animation: none !important; transition: none !important; }\n' + css;
  stage.append(stylesheet);
  copyMarkup(template.content, stage, fragment);
  const xml = new XMLSerializer().serializeToString(stage);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + artHeight +
    '"><foreignObject width="100%" height="100%">' + xml + '</foreignObject></svg>';
  const picture = new Image();
  picture.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await picture.decode();
  canvas.width = width;
  canvas.height = artHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.fillStyle = 'rgb(' + background.join(',') + ')';
  context.fillRect(0, 0, width, artHeight);
  context.drawImage(picture, 0, 0);
}

export function visualMatch(actual, expected) {
  return visualReport(actual, expected).score;
}

export function visualReport(actual, expected, overlay) {
  const getPixels = canvas => canvas.getContext('2d', { willReadFrequently: true })
    .getImageData(0, 0, canvas.width, canvas.height).data;
  const learner = getPixels(actual);
  const target = getPixels(expected);
  const { width, height } = expected;
  const regions = new Uint32Array(9);
  if (overlay) {
    overlay.width = width;
    overlay.height = height;
  }
  const context = overlay?.getContext('2d');
  const mask = context?.createImageData(width, height);
  let compared = 0;
  let matches = 0;
  for (let offset = 0; offset < target.length; offset += 4) {
    let relevant = false;
    let difference = 0;
    for (let channel = 0; channel < 3; channel++) {
      const left = learner[offset + channel];
      const right = target[offset + channel];
      relevant ||= Math.abs(left - background[channel]) > 13 || Math.abs(right - background[channel]) > 13;
      difference = Math.max(difference, Math.abs(left - right));
    }
    if (relevant) {
      compared++;
      if (difference <= 22) {
        matches++;
      } else if (mask) {
        const pixel = offset / 4;
        const column = Math.floor(3 * (pixel % width) / width);
        const row = Math.floor(3 * Math.floor(pixel / width) / height);
        regions[row * 3 + column]++;
        mask.data.set([211, 54, 37, 190], offset);
      }
    }
  }
  if (mask) context.putImageData(mask, 0, 0);
  const locations = [
    'Trên bên trái', 'Trên ở giữa', 'Trên bên phải', 'Giữa bên trái', 'Chính giữa',
    'Giữa bên phải', 'Dưới bên trái', 'Dưới ở giữa', 'Dưới bên phải',
  ];
  return {
    score: compared ? Math.floor(100 * matches / compared) : 100,
    regions: Array.from(regions, (pixels, index) => ({ name: locations[index], pixels }))
      .filter(region => region.pixels > 0).sort((a, b) => b.pixels - a.pixels),
  };
}

export function runJavaScript(code, tests, signal) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Trình chạy JavaScript';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.src = new URL('./sandbox.html', import.meta.url).href;
    const channel = new MessageChannel();
    const timeout = setTimeout(() => finish(new Error('Trình chạy JavaScript không phản hồi.')), 5500);
    const abort = () => finish(new DOMException('Đã hủy', 'AbortError'));
    function finish(error, data) {
      signal?.removeEventListener('abort', abort);
      clearTimeout(timeout);
      channel.port1.close();
      frame.remove();
      if (error) reject(error);
      else resolve(data.results);
    }
    if (signal?.aborted) {
      abort();
      return;
    }
    signal?.addEventListener('abort', abort, { once: true });
    channel.port1.onmessage = ({ data }) => finish(data.error ? new Error(data.error) : null, data);
    frame.addEventListener('load', () => {
      frame.contentWindow.postMessage({ type: 'run', payload: { code, tests } }, '*', [channel.port2]);
    }, { once: true });
    document.body.append(frame);
  });
}

export function runPostgres(code, signal) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./sql-worker.js', import.meta.url), { type: 'module' });
    const timeout = setTimeout(() => finish(new Error('PostgreSQL chạy quá thời gian. Hãy kiểm tra truy vấn rồi thử lại.')), 25000);
    const abort = () => finish(new DOMException('Đã hủy', 'AbortError'));
    function finish(error, data) {
      signal?.removeEventListener('abort', abort);
      clearTimeout(timeout);
      worker.terminate();
      if (error) reject(error);
      else resolve(data);
    }
    if (signal?.aborted) {
      abort();
      return;
    }
    signal?.addEventListener('abort', abort, { once: true });
    worker.onmessage = ({ data }) => finish(data.error ? new Error(data.error) : null, data);
    worker.onerror = () => finish(new Error('Không tải được PostgreSQL. Hãy thử tải lại trang.'));
    worker.postMessage(code);
  });
}

export function sqlMatch(actual, expected) {
  const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
  const header = same(actual.columns, expected.columns);
  const matched = expected.rows.filter((row, i) => same(actual.rows[i], row)).length;
  const total = 1 + Math.max(actual.rows.length, expected.rows.length) + Number(actual.truncated);
  return Math.floor(100 * (Number(header) + matched) / total);
}


const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

export function inspectStructure(source, exercise) {
  let markup;
  let json;
  let analysis;
  if (exercise.filename?.endsWith('.txt')) {
    const result = inspectCommands(source, exercise.title);
    if (result) return exercise.checks.map(([label], index) => ({ label, passed: Boolean(result[index]) }));
  }
  const javascript = /\.(?:[cm]?js|jsx)$/.test(exercise.filename ?? '');
  if (javascript) {
    try {
      analysis = analyze(source);
    } catch (error) {
      const position = error.loc ? ` Dòng ${error.loc.line}, cột ${error.loc.column + 1}.` : '';
      return [{ label: 'Sửa lỗi cú pháp trước khi chấm.' + position + ' ' + error.message, passed: false }];
    }
    const semantic = semanticChecks[exercise.title];
    if (semantic) return exercise.checks.map(([label], index) => ({ label, passed: Boolean(semantic[index]?.(analysis.root)) }));
  }
  if (exercise.format === 'html') {
    // No parsed markup is attached to the active page.
    markup = new DOMParser().parseFromString(source, 'text/html');
  } else if (exercise.filename === 'package.json') {
    try {
      json = JSON.parse(source);
    } catch {
      return exercise.checks.map(([label]) => ({ label, passed: false }));
    }
  }
  if (exercise.filename?.endsWith('.txt')) source = normalizeTerminal(source);
  if (exercise.format === 'native') {
    source = source.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\r\n]*|\/\*[\s\S]*?\*\//g,
      token => token.startsWith('/') ? token.replace(/[^\n]/g, ' ') : token);
    if (/\bthrow\s+(?:new\s+)?(?:std::logic_error|NotImplementedException|UnsupportedOperationException)\("TODO"\)/.test(source)) {
      return [{ label: 'Thay phần TODO trong hàm bằng lời giải trước khi kiểm tra.', passed: false }];
    }
  }

  // Remove parser-identified comments without accidentally removing URL strings.
  if (analysis) {
    for (const comment of [...analysis.comments].reverse()) source = source.slice(0, comment.start) +
      source.slice(comment.start, comment.end).replace(/[^\n]/g, ' ') + source.slice(comment.end);
  }
  const code = markup ? source.replace(/<!--[\s\S]*?-->/g, '') : json || analysis ? source
    : source.split('\n').filter(line => !/^\s*(?:\/\/|--|\/\*|\*)/.test(line)).join('\n');

  return exercise.checks.map(([label, condition, expected]) => {
    let passed;
    if (condition instanceof RegExp) {
      condition.lastIndex = 0;
      passed = condition.test(code);
    } else if (exercise.filename === 'package.json') {
      const path = JSON.parse(condition).split('.');
      const value = path.reduce((parent, key) => parent?.[key], json);
      passed = same(value, expected);
    } else {
      const nodes = [...markup.querySelectorAll(condition)];
      const values = nodes.map(node => node.textContent.trim().replace(/\s+/g, ' '));
      passed = expected === undefined ? nodes.length > 0
        : typeof expected === 'number' ? nodes.length === expected
        : same(values, Array.isArray(expected) ? expected : [expected]);
    }
    return { label, passed };
  });
}

export function sqlDifferences(actual, expected) {
  const compared = [];
  for (let i = 0; i < Math.max(actual.columns.length, expected.columns.length); i++) {
    if (actual.columns[i] !== expected.columns[i]) {
      compared.push({ label: 'Cột ' + (i + 1), actual: actual.columns[i], expected: expected.columns[i] });
    }
  }
  for (let i = 0; i < Math.max(actual.rows.length, expected.rows.length); i++) {
    const got = actual.rows[i];
    const wanted = expected.rows[i];
    if (same(got, wanted)) continue;
    if (!got || !wanted) {
      compared.push({ label: 'Hàng ' + (i + 1), actual: got, expected: wanted });
      continue;
    }
    for (let j = 0; j < Math.max(got.length, wanted.length); j++) {
      if (!same(got[j], wanted[j])) compared.push({
        label: 'Hàng ' + (i + 1) + ' · ' + (expected.columns[j] ?? actual.columns[j] ?? 'cột ' + (j + 1)),
        actual: got[j], expected: wanted[j],
      });
    }
  }
  return compared;
}
