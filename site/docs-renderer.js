const startsBlock = line =>
  /^#{1,4}\s/.test(line) ||
  line.startsWith('```') ||
  /^\s*[-*]\s+/.test(line) ||
  /^\s*\d+\.\s+/.test(line) ||
  /^\s*>/.test(line) ||
  /^\|.*\|$/.test(line);

const FENCE = String.fromCharCode(96).repeat(3);

function parseInline(source, html) {
  const tokens = source.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map(token => {
    if (!token) return '';
    if (token.startsWith('`') && token.endsWith('`')) {
      return html`<code>${token.slice(1, -1)}</code>`;
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      return html`<strong>${token.slice(2, -2)}</strong>`;
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return html`<em>${token.slice(1, -1)}</em>`;
    }
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return external
        ? html`<a href=${link[2]} target="_blank" rel="noopener">${link[1]}</a>`
        : html`<a href=${link[2]}>${link[1]}</a>`;
    }
    return token;
  });
}

function parseBlocks(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index++; continue; }

    const fence = line.startsWith(FENCE) ? line.slice(FENCE.length).trim() : null;
    if (fence !== null) {
      const code = [];
      index++;
      while (index < lines.length && !lines[index].startsWith(FENCE)) code.push(lines[index++]);
      if (index < lines.length) index++;
      blocks.push({ type: 'code', language: fence, text: code.join('\n') });
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] });
      index++;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quote.push(lines[index++].replace(/^\s*>\s?/, ''));
      }
      blocks.push({ type: quote[0]?.startsWith('NOTE:') ? 'note' : 'quote', lines: quote });
      continue;
    }

    if (/^\|.*\|$/.test(line) && index + 1 < lines.length && /^\|?[\s:|-]+\|?$/.test(lines[index + 1])) {
      const cells = value => value.replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
      const header = cells(line);
      index += 2;
      const rows = [];
      while (index < lines.length && /^\|.*\|$/.test(lines[index])) rows.push(cells(lines[index++]));
      blocks.push({ type: 'table', header, rows });
      continue;
    }

    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const items = [];
      while (index < lines.length && (ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/).test(lines[index])) {
        items.push(lines[index++].replace(ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/, ''));
      }
      blocks.push({ type: ordered ? 'ol' : 'ul', items });
      continue;
    }

    const paragraph = [line.trim()];
    index++;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines[index])) {
      paragraph.push(lines[index++].trim());
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }
  return blocks;
}

export function renderMarkdown(source, html) {
  return parseBlocks(source).map((block, index) => {
    if (block.type === 'heading') {
      const content = parseInline(block.text, html);
      if (block.level === 1) return html`<h2 key=${index}>${content}</h2>`;
      if (block.level === 2) return html`<h3 key=${index}>${content}</h3>`;
      return html`<h4 key=${index}>${content}</h4>`;
    }
    if (block.type === 'code') {
      return html`<pre key=${index} data-language=${block.language}><code>${block.text}</code></pre>`;
    }
    if (block.type === 'paragraph') {
      return html`<p key=${index}>${parseInline(block.text, html)}</p>`;
    }
    if (block.type === 'quote') {
      return html`<blockquote key=${index}>${block.lines.map((line, lineIndex) => html`<p key=${lineIndex}>${parseInline(line, html)}</p>`)}</blockquote>`;
    }
    if (block.type === 'note') {
      return html`<aside class="doc-note" key=${index}><span>NOTE</span><p>${parseInline(block.lines.join(' ').replace(/^NOTE:\s*/, ''), html)}</p></aside>`;
    }
    if (block.type === 'table') {
      return html`<div class="table-scroll" key=${index}><table>
        <thead><tr>${block.header.map((cell, cellIndex) => html`<th key=${cellIndex}>${parseInline(cell, html)}</th>`)}</tr></thead>
        <tbody>${block.rows.map((row, rowIndex) => html`<tr key=${rowIndex}>${row.map((cell, cellIndex) => html`<td key=${cellIndex}>${parseInline(cell, html)}</td>`)}</tr>`)}</tbody>
      </table></div>`;
    }
    return block.type === 'ol'
      ? html`<ol key=${index}>${block.items.map((item, itemIndex) => html`<li key=${itemIndex}>${parseInline(item, html)}</li>`)}</ol>`
      : html`<ul key=${index}>${block.items.map((item, itemIndex) => html`<li key=${itemIndex}>${parseInline(item, html)}</li>`)}</ul>`;
  });
}
