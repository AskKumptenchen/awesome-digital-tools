// Minimal markdown renderer for the repository's own docs (trusted, first-party content).
// Mirrors the renderer in scripts/build_site.py so docs pages look the same.

import { existsSync } from 'node:fs';
import { join } from 'node:path';

const DOC_FILES: Record<string, string> = {
  submit: 'docs/SUBMIT.md',
  contributing: 'CONTRIBUTING.md',
  methodology: 'docs/METHODOLOGY.md',
  verification: 'docs/VERIFICATION.md',
  'listing-policy': 'docs/LISTING_POLICY.md',
  badge: 'docs/BADGE.md',
  agents: 'AGENTS.md',
};

const SLUG_BY_FILE: Record<string, string> = Object.fromEntries(
  Object.entries(DOC_FILES).map(([slug, file]) => [file.toLowerCase(), slug]),
);

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const repoRoot = join(process.cwd(), '..');
const REPO_URL = 'https://github.com/Zer-0ne/awesome-digital-tools';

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

function normalizePath(dir: string, target: string): string {
  const parts = dir ? dir.split('/').filter(Boolean) : [];
  for (const seg of target.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}

/** Resolve a markdown link relative to the repository, trying root-relative then file-relative. */
function resolveRepoPath(dir: string, target: string): { path: string; isDir: boolean } {
  const isDir = target.endsWith('/');
  const clean = target.replace(/^\/+|\/+$/g, '');
  const rootPath = normalizePath('', clean);
  if (rootPath && existsSync(join(repoRoot, rootPath))) return { path: rootPath, isDir };
  const relPath = normalizePath(dir, clean);
  if (relPath && existsSync(join(repoRoot, relPath))) return { path: relPath, isDir };
  return { path: target.startsWith('.') ? relPath : rootPath || relPath, isDir };
}

/**
 * Rewrite repository-relative links in docs to site pages (/docs/<slug>/) or GitHub URLs.
 * Pass the doc slug so file-relative links (e.g. BADGE.md inside docs/SUBMIT.md) resolve.
 */
export function rewriteDocLinks(md: string, slug?: string): string {
  const file = slug ? DOC_FILES[slug] : '';
  const dir = file.includes('/') ? file.split('/').slice(0, -1).join('/') : '';
  return md.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label: string, target: string) => {
    if (/^(https?:|mailto:|#)/.test(target)) return whole;
    const [pathPart, hash] = target.split('#');
    const { path: resolved, isDir } = resolveRepoPath(dir, pathPart);
    const targetSlug = SLUG_BY_FILE[resolved.toLowerCase()];
    if (targetSlug) return `[${label}](/docs/${targetSlug}/${hash ? `#${hash}` : ''})`;
    const kind = isDir ? 'tree' : 'blob';
    return `[${label}](${REPO_URL}/${kind}/main/${resolved}${hash ? `#${hash}` : ''})`;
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
  html = html.replace(/href="(?!https?:|mailto:|#)([^"]+)"/g, (_m, href: string) => `href="${href.startsWith('/') ? `${base}${href}` : `${base}/${href}`}"`);
  return html;
}
