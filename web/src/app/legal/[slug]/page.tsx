import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalArticle } from '@/components/legal-article';
import { LEGAL_DOCS, getLegalDoc } from '@/lib/legal';
import { SITE_NAME } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return {};
  return {
    title: `${doc.title} — ${SITE_NAME}`,
    description: doc.summary,
    alternates: { canonical: `/legal/${doc.slug}/` },
  };
}

export default async function LegalDocPage({ params }: Params) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();
  return <LegalArticle doc={doc} />;
}
