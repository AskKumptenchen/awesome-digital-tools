import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getStats } from '@/lib/data';
import { SITE_NAME, asset } from '@/lib/site';

export const metadata: Metadata = {
  title: `Data downloads — ${SITE_NAME}`,
  description:
    'Download the catalogue as JSON, JSONL or CSV under CC0: digital tools with licence, pricing, self-hosting and verification fields.',
  alternates: { canonical: '/data/' },
};

const SAMPLE = `{
  "id": "bruno",
  "name": "Bruno",
  "website": "https://www.usebruno.com",
  "categories": ["api-testing", "developer-productivity"],
  "pricing": { "model": "open_source", "free_plan": null, "price": null },
  "open_source": true,
  "license": "MIT",
  "self_hosted": null,
  "no_signup": true,
  "integrations": { "api": null, "cli": true, "mcp": null },
  "verification": { "status": "verified", "last_checked": "2026-12-28",
                     "sources": ["https://www.usebruno.com", "https://github.com/usebruno/bruno"] },
  "status": "active"
}`;

export default function DataPage() {
  const { verified, total, builtDate } = getStats();
  const files: { name: string; file: string; label: string }[] = [
    { name: 'catalog.json', file: '/catalog.json', label: 'envelope + tools array' },
    { name: 'catalog.jsonl', file: '/catalog.jsonl', label: 'one tool per line' },
    { name: 'catalog.csv', file: '/catalog.csv', label: '31 flat columns' },
    { name: 'categories.json', file: '/catalog.json', label: 'taxonomy, ids, aliases' },
    { name: 'schema.json', file: '/schema.json', label: 'JSON Schema 2020-12' },
    { name: 'llms.txt', file: '/llms.txt', label: 'index for agents' },
    { name: 'llms-full.txt', file: '/llms-full.txt', label: 'whole catalogue, Markdown' },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Data' }]} />
      <PageHeader
        title="Data downloads"
        lede={
          <>
            The whole catalogue is open data under{' '}
            <a className="link-underline" href="https://creativecommons.org/publicdomain/zero/1.0/">
              CC0-1.0
            </a>
            . Copy it, mirror it, index it, ship it — no attribution required.
          </>
        }
      />

      <div className="pb-12">
        <Reveal>
          <h2 className="mb-4 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Files</h2>
          <dl className="ledger">
            {files.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>
                  <a className="link-underline" href={asset(f.file)}>
                    {f.label}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted">Regenerated on every merge. The copy you are reading was built {builtDate}.</p>
        </Reveal>

        <Reveal>
          <h2 className="mb-4 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">What is in each record</h2>
          <pre>
            <code>{SAMPLE}</code>
          </pre>
        </Reveal>

        <Reveal>
          <h2 className="mb-4 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">How to read it</h2>
          <ul>
            <li>
              <strong>null means unknown</strong>, not false. We only store false when a source says so.
            </li>
            <li>
              <strong>pricing.model</strong> — <code>free</code> means the vendor states the core product costs nothing;{' '}
              <code>open_source</code> records an open-source licence, <strong>not</strong> that the hosted product is
              free of charge; <code>unknown</code> is never inferred from the licence field.
            </li>
            <li>
              <strong>verification.status</strong> — <code>verified</code> (every non-null claim is backed by a quoted
              official source, repository metadata or the first-pass quote check; structural inference does not
              count), <code>maintainer_submitted</code> (at least one claim is unconfirmed), <code>stale</code> (no check
              for more than 180 days). {verified} of {total} are <code>verified</code>.
            </li>
            <li>
              <strong>last_checked</strong> — ISO date. Compare it to today before trusting a price.
            </li>
            <li>
              <strong>status</strong> — <code>active</code>, or <code>unmaintained</code> when the upstream repository is
              archived.
            </li>
          </ul>
        </Reveal>

        <Reveal>
          <h2 className="mb-4 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Embedding</h2>
          <p className="max-w-[68ch] text-ink-2">
            There is a small embeddable search widget: <Link className="link-underline" href="/embed">demo and snippet</Link>, or{' '}
            <a className="link-underline" href={asset('/assets/widget.js')}>
              assets/widget.js
            </a>{' '}
            (no dependencies, no tracking).
          </p>
        </Reveal>

        <Reveal>
          <h2 className="mb-4 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Licence</h2>
          <p className="text-sm text-muted">
            Catalog data: CC0-1.0. Code: MIT. Tool names and trademarks belong to their owners; we do not host logos.
          </p>
        </Reveal>
      </div>
    </>
  );
}
