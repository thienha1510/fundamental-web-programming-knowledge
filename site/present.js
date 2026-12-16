const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => escapes[char]);
}

export function inline(text) {
  return text.split(String.fromCharCode(96)).map((part, index) =>
    index % 2 ? '<code>' + escapeHTML(part) + '</code>' : escapeHTML(part)).join('');
}

export function highlight(text) {
  const tokens = /<!--[^]*?-->|\/\*[^]*?\*\/|\/\/[^\n]*|--[ \t][^\n]*|"[^"\n]*"|'[^'\n]*'|<\/?[a-z][\w.:-]*|\b(?:const|let|function|return|import|export|await|if|else|FROM|WHERE|SELECT|CREATE|TABLE|ORDER BY)\b/gi;
  let html = '';
  let cursor = 0;
  for (const match of text.matchAll(tokens)) {
    html += escapeHTML(text.slice(cursor, match.index));
    const token = match[0];
    let type = 'keyword';
    if (/^(?:<!--|\/\*|\/\/|--)/.test(token)) type = 'comment';
    else if (token.startsWith('<')) type = 'tag';
    else if (/^["']/.test(token)) type = 'string';
    html += '<span class="code-' + type + '">' + escapeHTML(token) + '</span>';
    cursor = match.index + token.length;
  }
  return html + escapeHTML(text.slice(cursor));
}

export function codeBlock(label, text) {
  return '<div class="lesson-code"><div class="code-head"><span>' + inline(label) +
    '</span><button type="button" class="copy-button" data-copy>Sao chép</button></div>' +
    '<pre tabindex="0"><code>' + highlight(text) + '</code></pre></div>';
}
