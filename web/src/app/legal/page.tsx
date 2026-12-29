import type { Metadata } from 'next';
import Link from 'next/link';
import { RevealItem, Stagger } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { LEGAL_DOCS } from '@/lib/legal';
import { REPO_URL, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `Legal and policies — ${SITE_NAME}`,
  description:
    'Privacy, terms of use, licensing and accessibility for the Awesome Digital Tools directory: a static, cookie-free site with CC0 data and MIT code.',
  alternates: { canonical: '/legal/' },
};

const EXTRA = [
  {
    href: '/docs/listing-policy',
    title: 'Listing policy',
    blurb: 'What belongs in the directory, what is refused, and how mistakes are corrected or removed.',
    more: 'Read the policy',
  },
  {
    href: '/docs/methodology',
    title: 'Methodology',
    blurb: 'How a listing is researched, sourced and verified — and what a check does not prove.',
    more: 'Read the methodology',
  },
];

export default function LegalIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Legal' }]} />
      <PageHeader
        kicker="Legal · Policies"
        title="Legal and policies"
        lede={
          <>
            How this directory is run, what you may do with its data, and what it stores in your browser (short version:
            nothing beyond your theme choice). Written in plain language, dated at the top of each page.
          </>
        }
      />
      <Stagger className="legal-index-grid">
        {LEGAL_DOCS.map((doc) => (
          <RevealItem key={doc.slug} as="div">
            <Link className="legal-card h-full" href={`/legal/${doc.slug}`}>
              <span className="bento-overline">{doc.kicker}</span>
              <h2>{doc.title}</h2>
              <p>{doc.summary}</p>
              <span className="legal-meta mb-2 mt-auto pt-2">
                <span>Effective {doc.effective}</span>
              </span>
              <span className="legal-more">
                Read {doc.title.toLowerCase()} <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          </RevealItem>
        ))}
        {EXTRA.map((item) => (
          <RevealItem key={item.href} as="div">
            <Link className="legal-card h-full" href={item.href}>
              <span className="bento-overline">Docs · Policy</span>
              <h2>{item.title}</h2>
              <p>{item.blurb}</p>
              <span className="legal-more">
                {item.more} <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          </RevealItem>
        ))}
      </Stagger>
      <p className="pb-12 text-sm text-muted">
        Questions, corrections and removal requests go through the public repository:{' '}
        <a className="link-underline" href={`${REPO_URL}/issues`}>
          github.com/Zer-0ne/awesome-digital-tools/issues
        </a>
        . A listing is checked against its official source before any change is merged.
      </p>
    </>
  );
}
