'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

type Tag = 'div' | 'section' | 'li' | 'article' | 'span' | 'p' | 'header' | 'h1' | 'h2';

/**
 * Scroll reveal, progressive enhancement.
 * Content is visible in server HTML and without JavaScript; the hidden state is only
 * applied on the client to elements that are still below the fold, then released by
 * an IntersectionObserver. Reduced-motion users never see a hidden state.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return; // already on screen at mount: no flash
    el.dataset.reveal = 'pending';
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = 'in';
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = as as 'div';
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={`reveal ${className ?? ''}`}
      style={delay ? { ...style, ['--reveal-delay' as string]: `${delay}s` } : style}
    >
      {children}
    </Component>
  );
}

/** Wrapper that gives each direct child a small incremental reveal delay (see globals.css). */
export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return <div className={`stagger ${className ?? ''}`}>{children}</div>;
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  return (
    <Reveal as={as} className={className}>
      {children}
    </Reveal>
  );
}
