import type { Metadata } from 'next';
import { Reveal } from '@/components/reveal';
import { EmbedWidget } from '@/components/embed-widget';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: `Embed the catalog — ${SITE_NAME}`,
  description:
    'Embeddable search widget for the Awesome Digital Tools catalogue: no dependencies, no tracking, loads catalog.json from this site.',
  alternates: { canonical: '/embed/' },
};

export default function EmbedPage() {
  const snippet = `<div id="adt-widget"></div>
<script src="${SITE_URL}/assets/widget.js" defer
        data-src="${SITE_URL}/catalog.json"
        data-target="#adt-widget"></script>`;

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Embed' }]} />
      <PageHeader
        title="Embed the catalogue"
        lede={
          <>
            A small search widget you can drop on any page. It loads <code>catalog.json</code> from this site once,
            filters locally, and sends no data anywhere.
          </>
        }
      />

      <div className="pb-12">
        <Reveal className="panel">
          <EmbedWidget />
        </Reveal>

        <Reveal>
          <h2 className="mb-3 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Copy this</h2>
          <pre>
            <code>{snippet}</code>
          </pre>
        </Reveal>

        <Reveal>
          <h2 className="mb-3 mt-10 font-display text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)]">Options</h2>
          <ul>
            <li>
              <code>data-src</code> — where <code>catalog.json</code> lives (self-host it if you like).
            </li>
            <li>
              <code>data-target</code> — CSS selector for the container.
            </li>
            <li>
              <code>data-limit</code> — maximum results to show (default 8).
            </li>
            <li>
              <code>data-placeholder</code> — input placeholder text.
            </li>
          </ul>
          <p className="text-sm text-muted">
            Plain HTML and CSS inside your own container; it inherits your fonts. CC0 licensed like the data.
          </p>
        </Reveal>
      </div>
    </>
  );
}
