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
  const getPixels = canvas => canvas.getContext('2d', { willReadFrequently: true })
    .getImageData(0, 0, canvas.width, canvas.height).data;
  const learner = getPixels(actual);
  const target = getPixels(expected);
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
      if (difference <= 22) matches++;
    }
  }
  return compared ? Math.floor(100 * matches / compared) : 100;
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
