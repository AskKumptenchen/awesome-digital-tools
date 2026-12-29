import type { Metadata } from 'next';
import Link from 'next/link';
import { RevealItem, Stagger } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { DOCS } from '@/lib/data';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `Docs — ${SITE_NAME}`,
  description:
    'Documentation for the Awesome Digital Tools directory: submitting, methodology, verification, listing policy and agent use.',
  alternates: { canonical: '/docs/' },
};

export default function DocsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Docs' }]} />
      <PageHeader title="Docs" lede="How this directory works, how to add to it, and how to consume it." />
      <Stagger className="grid-2 pb-6" stagger={0.06}>
        {Object.entries(DOCS).map(([slug, doc]) => (
          <RevealItem key={slug} as="section" className="panel flex flex-col transition-shadow duration-300 hover:shadow-[var(--lift-shadow)]">
            <h2 className="mb-2 font-display text-[clamp(1.3rem,1.2rem+0.45vw,1.55rem)]">
              <Link href={`/docs/${slug}`} className="link-underline">
                {doc.title}
              </Link>
            </h2>
            <p className="mb-0 text-[0.9375rem] text-ink-2">{doc.blurb}</p>
          </RevealItem>
        ))}
      </Stagger>
      <div className="pb-12">
        <p className="text-sm text-muted">
          Policies and the small print live under{' '}
          <Link className="link-underline" href="/legal">
            Legal
          </Link>
          :{' '}
          <Link className="link-underline" href="/legal/privacy">
            privacy
          </Link>
          ,{' '}
          <Link className="link-underline" href="/legal/terms">
            terms of use
          </Link>
          ,{' '}
          <Link className="link-underline" href="/legal/licensing">
            licensing
          </Link>{' '}
          and{' '}
          <Link className="link-underline" href="/legal/accessibility">
            accessibility
          </Link>
          .
        </p>
      </div>
    </>
  );
}
