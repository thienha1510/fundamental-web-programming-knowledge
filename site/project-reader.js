import { projectFiles } from './vendor/project-files.js';
import { codeBlock, escapeHTML as esc, inline } from './present.js';

function readme(source) {
  const lines = source.split('\n');
  let html = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const language = line.slice(3), body = [];
      while (++i < lines.length && !lines[i].startsWith('```')) body.push(lines[i]);
      html += codeBlock(language || 'Mã', body.join('\n'));
    } else if (/^#{1,6} /.test(line)) html += '<h4>' + inline(line.replace(/^#+ /, '')) + '</h4>';
    else if (line.startsWith('|') && lines[i + 1]?.match(/^\|\s*[-:]/)) {
      const cells = row => row.split('|').slice(1, -1).map(cell => cell.trim());
      html += '<div class="table-scroll"><table><thead><tr>' + cells(line).map(c => '<th scope="col">' + inline(c) + '</th>').join('') + '</tr></thead><tbody>';
      i++;
      while (lines[i + 1]?.startsWith('|')) html += '<tr>' + cells(lines[++i]).map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>';
      html += '</tbody></table></div>';
    } else if (line.trim()) html += '<p>' + inline(line.replace(/^\d+\. /, '')) + '</p>';
  }
  return html;
}

export function projectCode(project, path) {
  const source = projectFiles[project]?.[path];
  if (source === undefined) throw new Error('Thiếu tệp dự án: ' + project + '/' + path);
  return '<details class="project-source"><summary>' + esc(path === 'README.md' ? 'Hướng dẫn cài, chạy và nghiệm thu dự án' : 'Xem tệp đầy đủ · ' + path) + '</summary><div>' +
    (path === 'README.md' ? readme(source) : codeBlock(project + '/' + path, source)) + '</div></details>';
}
