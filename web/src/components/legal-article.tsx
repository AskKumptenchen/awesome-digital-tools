import Link from 'next/link';
import type { ReactNode } from 'react';
import { Reveal } from './reveal';
import { LegalToc, LegalTocMobile } from './legal-toc';
import { Breadcrumbs, PageHeader } from './ui';
import type { LegalBlock, LegalDoc } from '@/lib/legal';

/** Inline formatting for the first-party legal copy: **bold**, `code`, [label](href). */
function inline(text: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) {
        return (
          <Link key={i} href={href} className="link-underline">
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={href} rel="noopener noreferrer" className="link-underline">
          {label}
        </a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const code = part.match(/^`([^`]+)`$/);
    if (code) return <code key={i}>{code[1]}</code>;
    return <span key={i}>{part}</span>;
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (block.t === 'p') return <p>{inline(block.text)}</p>;
  if (block.t === 'h3') return <h3>{inline(block.text)}</h3>;
  if (block.t === 'ul') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{inline(item)}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="callout">
      <p>{inline(block.text)}</p>
    </div>
  );
}

export function LegalArticle({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Legal', href: '/legal' }, { label: doc.title }]}
      />
      <PageHeader
        kicker={doc.kicker}
        title={doc.title}
        lede={doc.summary}
        meta={
          <span className="legal-meta inline-flex">
            <span>Effective {doc.effective}</span>
            <span>Applies to the whole directory</span>
          </span>
        }
      />

      <div className="legal-layout">
        <div>
          <LegalTocMobile sections={doc.sections.map(({ id, heading }) => ({ id, heading }))} />
          {doc.sections.map((section) => (
            <Reveal key={section.id} as="section" className="legal-section">
              <h2 id={section.id}>{section.heading}</h2>
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </Reveal>
          ))}
          <p className="mt-6 text-sm text-muted">
            Related reading:{' '}
            <Link className="link-underline" href="/docs/listing-policy">
              Listing policy
            </Link>
            ,{' '}
            <Link className="link-underline" href="/docs/methodology">
              Methodology
            </Link>
            ,{' '}
            <Link className="link-underline" href="/docs/verification">
              What verified means
            </Link>
            .
          </p>
        </div>

        <LegalToc sections={doc.sections.map(({ id, heading }) => ({ id, heading }))} />
      </div>
    </>
  );
}
