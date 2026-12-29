// Minimal markdown renderer for the repository's own docs (trusted, first-party content).
// Mirrors the renderer in scripts/build_site.py so docs pages look the same.

const DOC_SLUGS: Record<string, string> = {
  submit: 'submit',
  contributing: 'contributing',
  methodology: 'methodology',
  verification: 'verification',
  'listing-policy': 'listing-policy',
  badge: 'badge',
  agents: 'agents',
};

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inline(text: string): string {
  let out = esc(text);
  const codes: string[] = [];
  out = out.replace(/`([^`]+)`/g, (_m, c: string) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '<em>$1</em>');
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, n: string) => `<code>${codes[Number(n)]}</code>`);
  return out;
}

/** Rewrite repository-relative links in docs to site pages or GitHub. */
export function rewriteDocLinks(md: string): string {
  return md.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label: string, target: string) => {
    if (/^(https?:|mailto:|#)/.test(target)) return whole;
    const clean = target.split('#')[0].split('/').pop() || '';
    const stem = clean.endsWith('.md') ? clean.slice(0, -3) : clean;
    if (clean.endsWith('.md') && DOC_SLUGS[stem]) return `[${label}](${stem})`;
    if (clean.endsWith('.md') && stem === 'readme') return `[${label}](/)`;
    return `[${label}](https://github.com/Zer-0ne/awesome-digital-tools/blob/main/${target.replace(/^\.\//, '')})`;
  });
}

export function mdToHtml(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let para: string[] = [];
  let i = 0;

  const flush = () => {
    if (para.length) {
      out.push(`<p>${inline(para.join(' ').trim())}</p>`);
      para = [];
    }
  };

  while (i < lines.length) {
    const s = lines[i].trim();

    if (s.startsWith('```')) {
      flush();
      i += 1;
      const buf: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = s.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flush();
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (s.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      flush();
      const header = s.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
        i += 1;
      }
      let table = '<div class="table-scroll"><table><thead><tr>';
      table += header.map((h) => `<th>${inline(h)}</th>`).join('');
      table += '</tr></thead><tbody>';
      for (const row of rows) {
        table += `<tr>${row.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`;
      }
      out.push(`${table}</tbody></table></div>`);
      continue;
    }

    if (/^([-*]|\d+\.)\s+/.test(s)) {
      flush();
      const ordered = /^\d+\.\s+/.test(s);
      const tag = ordered ? 'ol' : 'ul';
      const items: string[] = [];
      while (i < lines.length && /^([-*]|\d+\.)\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^([-*]|\d+\.)\s+/, ''));
        i += 1;
      }
      out.push(`<${tag}>${items.map((it) => `<li>${inline(it)}</li>`).join('')}</${tag}>`);
      continue;
    }

    if (s.startsWith('>')) {
      flush();
      out.push(`<div class="callout"><p>${inline(s.replace(/^>\s*/, ''))}</p></div>`);
      i += 1;
      continue;
    }

    if (!s) {
      flush();
      i += 1;
      continue;
    }

    para.push(s);
    i += 1;
  }

  flush();
  let html = out.join('\n');
  // Internal doc links become real site routes (with deployment base path).
  html = html.replace(/href="(?!https?:|mailto:|#)([^"]+)"/g, (_m, href: string) => `href="${base}/${href}"`);
  return html;
}
