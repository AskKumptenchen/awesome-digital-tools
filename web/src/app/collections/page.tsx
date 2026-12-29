import type { Metadata } from 'next';
import Link from 'next/link';
import { RevealItem, Stagger } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getCollections } from '@/lib/data';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `Collections — ${SITE_NAME}`,
  description:
    'Curated shortlists: tools without signup, privacy-first utilities, self-hosted developer tools, open-source alternatives and more.',
  alternates: { canonical: '/collections/' },
};

export default function CollectionsPage() {
  const collections = getCollections();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Collections' }]} />
      <PageHeader
        title="Collections"
        lede={
          <>
            Short, filtered lists built around one question. Every collection states its selection criteria, and the
            criteria are checked against the structured fields rather than asserted.
          </>
        }
      />
      <Stagger className="grid-2 pb-12" stagger={0.07}>
        {collections.map((x) => (
          <RevealItem key={x.id} as="section" className="panel flex flex-col transition-shadow duration-300 hover:shadow-[var(--lift-shadow)]">
            <h2 className="mb-2 font-display text-[clamp(1.3rem,1.2rem+0.45vw,1.55rem)]">
              <Link href={`/collections/${x.id}`} className="link-underline">
                {x.title}
              </Link>
            </h2>
            <p className="text-[0.9375rem] text-ink-2">{x.question}</p>
            <p className="mb-0 mt-auto text-sm text-muted">{x.tool_ids.length} tools</p>
          </RevealItem>
        ))}
      </Stagger>
    </>
  );
}
