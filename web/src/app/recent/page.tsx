import type { Metadata } from 'next';
import { Reveal } from '@/components/reveal';
import { ToolRows } from '@/components/tool-row';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getCategoryNameMap, getRecentTools } from '@/lib/data';
import { rowFromTool } from '@/lib/rows';
import { SITE_NAME, asset } from '@/lib/site';

export const metadata: Metadata = {
  title: `Recently added — ${SITE_NAME}`,
  description: 'The newest tools added to the Awesome Digital Tools directory, with the date each listing was added.',
  alternates: { canonical: '/recent/' },
};

export default function RecentPage() {
  const names = getCategoryNameMap();
  const rows = getRecentTools(60).map((t) => rowFromTool(t, names, { showDate: true, compact: true }));

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Recently added' }]} />
      <PageHeader
        title="Recently added"
        lede={
          <>
            Newest listings first, with the date each was added. The same list is available as an Atom feed at{' '}
            <a className="link-underline" href={asset('/feed.xml')}>
              feed.xml
            </a>
            .
          </>
        }
      />
      <Reveal>
        <ToolRows rows={rows} compact />
      </Reveal>
      <div className="h-12" />
    </>
  );
}
