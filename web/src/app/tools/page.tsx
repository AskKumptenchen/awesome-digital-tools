import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ToolList } from '@/components/tool-list';
import { Breadcrumbs, PageHeader } from '@/components/ui';
import { getCategoryDoc, getCategoryIndex, getCategoryNameMap, getSearchIndex } from '@/lib/data';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: `All tools — ${SITE_NAME}`,
  description:
    'Browse all listed digital tools: open-source software, developer utilities, AI agents, MCP servers, APIs and self-hosted apps. Filter by pricing, licence and integration.',
  alternates: { canonical: '/tools/' },
};

export default function ToolsPage() {
  const index = getSearchIndex();
  const categoryIndex = getCategoryIndex();
  const categoryNames = getCategoryNameMap();
  const categoryOptions = getCategoryDoc()
    .categories.filter((c) => (categoryIndex[c.id] || []).length > 0)
    .map((c) => ({ id: c.id, label: c.name }));

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'All tools' }]} />
      <PageHeader
        title="All tools"
        lede={
          <>
            {index.count} reviewed listings. Search and filters apply as you type across the whole catalogue — the
            page you are on is shareable, filters live in the URL.
          </>
        }
      />
      <div className="pb-12">
        <Suspense fallback={<p className="text-sm text-muted">Loading the catalogue…</p>}>
          <ToolList
            tools={index.tools}
            categoryNames={categoryNames}
            categoryOptions={categoryOptions}
            total={index.count}
          />
        </Suspense>
      </div>
    </>
  );
}
