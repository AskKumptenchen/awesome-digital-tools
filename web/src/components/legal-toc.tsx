'use client';

import { useEffect, useState } from 'react';

type Section = { id: string; heading: string };

function useActiveSection(sections: Section[]): string {
  const [active, setActive] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return active;
}

function TocList({ sections, active }: { sections: Section[]; active: string }) {
  return (
    <ol>
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            aria-current={active === section.id ? 'true' : undefined}
            data-active={active === section.id ? 'true' : undefined}
          >
            {section.heading}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Sticky sidebar TOC with scroll-spy (desktop). */
export function LegalToc({ sections }: { sections: Section[] }) {
  const active = useActiveSection(sections);
  return (
    <nav className="legal-toc hidden lg:block" aria-label="On this page">
      <h2>On this page</h2>
      <TocList sections={sections} active={active} />
    </nav>
  );
}

/** Collapsed disclosure version shown above the article on small screens. */
export function LegalTocMobile({ sections }: { sections: Section[] }) {
  const active = useActiveSection(sections);
  return (
    <details className="legal-toc-mobile lg:hidden">
      <summary>On this page</summary>
      <TocList sections={sections} active={active} />
    </details>
  );
}
