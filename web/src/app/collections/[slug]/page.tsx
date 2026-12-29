import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/reveal';
import { ToolRows } from '@/components/tool-row';
import { Breadcrumbs, Callout, PageHeader } from '@/components/ui';
import { getCatalog, getCategoryNameMap, getCollections, getStats } from '@/lib/data';
import { rowFromTool } from '@/lib/rows';
import { SITE_NAME } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollections().find((c) => c.id === slug);
  if (!col) return {};
  return {
    title: `${col.title} — ${SITE_NAME}`,
    description: col.answer,
    alternates: { canonical: `/collections/${col.id}/` },
  };
}

export default async function CollectionPage({ params }: Params) {
  const { slug } = await params;
  const col = getCollections().find((c) => c.id === slug);
  if (!col) notFound();

  const byId = new Map(getCatalog().tools.map((t) => [t.id, t]));
  const names = getCategoryNameMap();
  const { builtDate } = getStats();
  const tools = col.tool_ids.map((id) => byId.get(id)).filter((t): t is NonNullable<typeof t> => Boolean(t));

  const covered = new Set(tools.flatMap((t) => t.categories));
  const verified = tools.filter((t) => t.verification.status === 'verified').length;
  const glance = [
    { label: 'Tools in this list', value: String(tools.length) },
    { label: 'Categories touched', value: String(covered.size) },
    { label: 'Verified listings', value: String(verified) },
    { label: 'Criteria checked on', value: col.updated || builtDate },
  ];

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Collections', href: '/collections' }, { label: col.title }]}
      />
      <PageHeader title={col.title} lede={col.question} />

      <Reveal className="bento mb-4">
        <div className="bento-cell span-8">
          <span className="bento-overline">The answer</span>
          <div className="callout dropcap m-0 border-0 bg-transparent p-0">
            <p>{col.answer}</p>
          </div>
          <div className="mt-auto border-t border-border pt-4">
            <span className="bento-overline">Selection criterion</span>
            <p className="m-0 max-w-[68ch] text-[0.9375rem] leading-relaxed text-ink-2">{col.criteria.text}</p>
          </div>
        </div>
        <div className="bento-cell bento-cell--tint span-4">
          <span className="bento-overline">At a glance</span>
          <dl className="ledger m-0">
            {glance.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd className="meta-num">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <p className="mb-0 mt-3 text-sm text-muted">
        Criteria checked {col.updated || builtDate} · {tools.length} tools · every row links to its sources and check date.
      </p>

      <section className="block">
        <Reveal>
          <h2 className="mb-4 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">The list</h2>
        </Reveal>
        <ToolRows rows={tools.map((t) => rowFromTool(t, names))} />
        <p className="mt-4 text-sm text-muted">
          Pricing and limits change. Each row links to a tool page with its sources and check date.
        </p>
      </section>
    </>
  );
}
