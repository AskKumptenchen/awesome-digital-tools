import type { Metadata } from 'next';
import Link from 'next/link';
import { RevealItem, Stagger } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getComparisons } from '@/lib/data';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `Comparisons — ${SITE_NAME}`,
  description:
    'Fact-based comparisons of open-source and free alternatives: licence, pricing, self-hosting, API and MCP support, with verification dates.',
  alternates: { canonical: '/comparisons/' },
};

export default function ComparisonsPage() {
  const comparisons = getComparisons();
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Comparisons' }]} />
      <PageHeader
        title="Comparisons"
        lede={
          <>
            Side-by-side facts for choices people actually research. Tables are generated from the structured listings,
            so the unknowns stay visible and every row links to its sources.
          </>
        }
      />
      <Stagger className="grid-2 pb-12" stagger={0.07}>
        {comparisons.map((x) => (
          <RevealItem key={x.id} as="section" className="panel flex flex-col transition-shadow duration-300 hover:shadow-[var(--lift-shadow)]">
            <h2 className="mb-2 font-display text-[clamp(1.3rem,1.2rem+0.45vw,1.55rem)]">
              <Link href={`/comparisons/${x.id}`} className="link-underline">
                {x.title}
              </Link>
            </h2>
            <p className="text-[0.9375rem] text-ink-2">{x.question}</p>
            <p className="mb-0 mt-auto text-sm text-muted">{x.tool_ids.length} options compared</p>
          </RevealItem>
        ))}
      </Stagger>
    </>
  );
}
