import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui';
import { DOCS, getDocMarkdown } from '@/lib/data';
import { mdToHtml, rewriteDocLinks } from '@/lib/markdown';
import { SITE_NAME } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(DOCS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = DOCS[slug];
  if (!doc) return {};
  return {
    title: `${doc.title} — ${SITE_NAME}`,
    description: `${doc.title} — how the Awesome Digital Tools directory works and how to take part.`,
    alternates: { canonical: `/docs/${slug}/` },
  };
}

export default async function DocPage({ params }: Params) {
  const { slug } = await params;
  const doc = DOCS[slug];
  const markdown = getDocMarkdown(slug);
  if (!doc || !markdown) notFound();

  const body = markdown.replace(/^#\s+.*\n/, '');
  const html = mdToHtml(rewriteDocLinks(body, slug));

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Docs', href: '/docs' }, { label: doc.title }]} />
      <article className="prose">
        <h1>{doc.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </>
  );
}
