import Link from 'next/link';
import type { ReactNode } from 'react';
import { STATUS_LABEL } from '@/lib/format';
import { Reveal } from './reveal';

export function StatusPill({ status }: { status: string }) {
  const info = STATUS_LABEL[status] ?? { label: status, tone: 'archived' as const };
  return <span className={`pill pill-${info.tone}`}>{info.label}</span>;
}

export function Tag({ children, href }: { children: ReactNode; href?: string }) {
  if (href) {
    return (
      <Link className="tag" href={href}>
        {children}
      </Link>
    );
  }
  return <span className="tag">{children}</span>;
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="more" href={href}>
      {children}
      <span className="more-arrow" aria-hidden="true">
        &rarr;
      </span>
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Callout({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'warn' }) {
  return <div className={`callout ${tone === 'warn' ? 'callout-warn' : ''}`}>{children}</div>;
}

/** Page heading used by every inner route: kicker, title, lede. */
export function PageHeader({
  kicker,
  title,
  lede,
  meta,
  children,
}: {
  kicker?: string;
  title: string;
  lede?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pt-8 pb-6 md:pt-12 md:pb-8">
      {kicker ? (
        <Reveal as="p" className="kicker" y={10}>
          {kicker}
        </Reveal>
      ) : null}
      <Reveal as="h1" y={22}>
        {title}
      </Reveal>
      {lede ? (
        <Reveal as="p" className="lede" delay={0.08}>
          {lede}
        </Reveal>
      ) : null}
      {meta ? (
        <Reveal as="p" className="text-sm text-muted" delay={0.12}>
          {meta}
        </Reveal>
      ) : null}
      {children}
    </header>
  );
}

export function SectionHead({
  title,
  action,
  number,
}: {
  title: string;
  action?: ReactNode;
  number?: string;
}) {
  return (
    <div className="block-head">
      <h2>
        {number ? (
          <span className="self-start pt-[.35em] font-mono text-xs font-medium text-gold">{number}</span>
        ) : null}
        {title}
      </h2>
      {action}
    </div>
  );
}
