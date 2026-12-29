import Link from 'next/link';
import { PageHeader } from '@/components/ui';

export const metadata = {
  title: 'Not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        lede="That URL is not in the directory."
      />
      <p className="pb-16 text-ink-2">
        Try the{' '}
        <Link className="link-underline" href="/tools">
          all-tools list
        </Link>
        ,{' '}
        <Link className="link-underline" href="/categories">
          the categories
        </Link>
        , or{' '}
        <Link className="link-underline" href="/collections">
          the curated collections
        </Link>
        .
      </p>
    </>
  );
}
