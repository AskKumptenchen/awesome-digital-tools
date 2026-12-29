import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ALERT_LABEL: Record<string, string> = {
  NOTE: 'Note',
  TIP: 'Tip',
  IMPORTANT: 'Important',
  WARNING: 'Warning',
  CAUTION: 'Caution',
};

/** GitHub alert syntax (`> [!TIP]`) → a bold lead-in inside the quote. */
function normalizeAlerts(md: string): string {
  return md.replace(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][^\n]*$/gm, (_m, kind: string) => {
    return `> **${ALERT_LABEL[kind] ?? kind}**`;
  });
}

function normalizeRepoPath(path: string): string {
  const parts: string[] = [];
  for (const seg of path.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}

/**
 * Third-party README rendered safely: raw HTML is skipped (no rehype-raw), images are dropped so
 * the page makes no third-party requests, relative links resolve against the project's GitHub
 * repository (never against this site), and every link opens in a new tab.
 */
export function Readme({ markdown, repo }: { markdown: string; repo: string }) {
  function urlTransform(url: string): string {
    if (/^(https?:|mailto:)/i.test(url)) return url;
    if (url.startsWith('#')) return `https://github.com/${repo}#${url.slice(1)}`;
    const [pathPart, hash] = url.split('#');
    const rel = normalizeRepoPath(pathPart.replace(/^\//, ''));
    return `https://github.com/${repo}/blob/HEAD/${rel}${hash ? `#${hash}` : ''}`;
  }

  return (
    <div className="readme">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={urlTransform}
        components={{
          img: () => null,
          a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />,
          h1: ({ node: _node, ...props }) => <h2 {...props} />,
          h2: ({ node: _node, ...props }) => <h3 {...props} />,
          h3: ({ node: _node, ...props }) => <h4 {...props} />,
        }}
      >
        {normalizeAlerts(markdown)}
      </ReactMarkdown>
    </div>
  );
}
