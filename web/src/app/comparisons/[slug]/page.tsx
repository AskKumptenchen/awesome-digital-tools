import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getCatalog, getComparisons } from '@/lib/data';
import { COMPARE_LABELS, compareValue } from '@/lib/format';
import { SITE_NAME } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getComparisons().map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const comp = getComparisons().find((c) => c.id === slug);
  if (!comp) return {};
  return {
    title: `${comp.title} — ${SITE_NAME}`,
    description: comp.answer,
    alternates: { canonical: `/comparisons/${comp.id}/` },
  };
}

const DEFAULT_ATTRS = ['license', 'pricing_model', 'self_hosted', 'no_signup', 'has_api', 'has_cli', 'has_mcp', 'last_checked'];

export default async function ComparisonPage({ params }: Params) {
  const { slug } = await params;
  const comp = getComparisons().find((c) => c.id === slug);
  if (!comp) notFound();

  const byId = new Map(getCatalog().tools.map((t) => [t.id, t]));
  const tools = comp.tool_ids.map((id) => byId.get(id)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const attrs = comp.attributes && comp.attributes.length > 0 ? comp.attributes : DEFAULT_ATTRS;

  const verified = tools.filter((t) => t.verification.status === 'verified').length;
  const glance = [
    { label: 'Options compared', value: String(tools.length) },
    { label: 'Attributes in the table', value: String(attrs.length) },
    { label: 'Verified listings', value: String(verified) },
    { label: 'Criteria', value: comp.criteria.filter ? Object.values(comp.criteria.filter).join(' · ') : 'stated' },
  ];

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Comparisons', href: '/comparisons' }, { label: comp.title }]}
      />
      <PageHeader title={comp.title} lede={comp.question} />

      <Reveal className="bento mb-4">
        <div className="bento-cell span-8">
          <span className="bento-overline">The answer</span>
          <div className="callout dropcap m-0 border-0 bg-transparent p-0">
            <p>{comp.answer}</p>
          </div>
          <div className="mt-auto border-t border-border pt-4">
            <span className="bento-overline">How these were chosen</span>
            <p className="m-0 max-w-[68ch] text-[0.9375rem] leading-relaxed text-ink-2">{comp.criteria.text}</p>
          </div>
        </div>
        <div className="bento-cell bento-cell--tint span-4">
          <span className="bento-overline">At a glance</span>
          <dl className="ledger m-0">
            {glance.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd className="meta-num break-words">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-3 mt-8 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Side by side</h2>
        <div className="table-scroll">
          <table>
            <caption>
              Facts come from each structured listing. “unknown” means we have not verified it, not that the answer is
              no.
            </caption>
            <thead>
              <tr>
                <th>Tool</th>
                {attrs.map((a) => (
                  <th key={a}>{COMPARE_LABELS[a] || a}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tools.map((t) => (
                <tr key={t.id}>
                  <td>
                    <Link className="link-underline font-semibold" href={`/tools/${t.id}`}>
                      {t.name}
                    </Link>
                  </td>
                  {attrs.map((a) => (
                    <td key={a}>{compareValue(t, a)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-3 mt-8 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Known limitations</h2>
        <ul>
          {tools.map((t) => (
            <li key={t.id}>
              <strong>{t.name}</strong> —{' '}
              {t.limitations && t.limitations.length > 0
                ? t.limitations.join('; ')
                : 'no limitation documented in our sources'}
            </li>
          ))}
        </ul>
      </Reveal>

      <p className="pb-12 text-sm text-muted">Each tool name links to a page listing its sources and check date.</p>
    </>
  );
}
