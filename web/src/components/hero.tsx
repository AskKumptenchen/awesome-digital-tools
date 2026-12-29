'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type CSSProperties } from 'react';

function delay(ms: number): CSSProperties {
  return { ['--enter-delay' as string]: `${ms}ms` };
}

export function Hero({ categories }: { categories: { id: string; label: string }[] }) {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (category) params.set('category', category);
    const query = params.toString();
    router.push(query ? `/tools?${query}` : '/tools');
  }

  return (
    <section className="grid gap-5 border-b border-border pb-8 pt-8 lg:grid-cols-[minmax(0,7.5fr)_minmax(0,4.5fr)] lg:gap-x-12 lg:pb-10 lg:pt-14">
      <div className="min-w-0 lg:row-span-2">
        <p className="kicker enter" style={delay(0)}>
          Independent · Sourced · Dated
        </p>
        <h1 className="mb-4 font-display text-[clamp(2rem,0.4rem+7.84vw,4.5rem)] font-medium leading-[.99] tracking-[-0.022em]">
          <span className="enter block" style={delay(70)}>
            Exceptional tools.
          </span>
          <span className="enter block" style={delay(160)}>
            <em className="font-normal italic text-gold">Considered choices.</em>
          </span>
        </h1>
        <p className="lede enter" style={delay(260)}>
          An independent, sourced directory of digital tools for curious minds, developers and modern creators.
        </p>

        <div className="enter mt-6 flex flex-wrap items-center gap-3" style={delay(340)}>
          <Link className="btn group min-h-[3.25rem] px-7" href="/tools">
            Browse the directory
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
              &rarr;
            </span>
          </Link>
          <Link className="quiet-link" href="/contribute">
            Submit a tool <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <p className="enter-fade mt-4 hidden max-w-[54ch] text-sm text-muted md:block" style={delay(460)}>
          Every listing is a JSON file with evidence. Unverified values read “unknown” — never “no”.
        </p>
      </div>

      <aside
        className="enter min-w-0 self-center rounded-[14px] border border-border bg-surface p-5 shadow-[var(--soft-shadow)] transition-shadow duration-500 hover:shadow-[var(--lift-shadow)] lg:p-6"
        aria-label="Search the directory"
        style={delay(180)}
      >
        <form className="flex flex-col gap-3" onSubmit={submit} role="search">
          <label className="field field-search flex-none">
            <span>Search the directory</span>
            <input
              type="search"
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="PDF, MCP, notes…"
              autoComplete="off"
            />
          </label>
          <div className="flex flex-wrap items-end gap-3">
            <label className="field flex-1">
              <span>Category</span>
              <select name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn btn-accent flex-none" type="submit">
              Search
            </button>
          </div>
        </form>
        <div className="mt-4 flex flex-col items-start gap-1.5 text-[0.8125rem] text-muted" aria-label="Suggested searches">
          <span className="font-semibold text-ink-2">Suggested searches</span>
          <span className="flex flex-wrap gap-1">
            {[
              ['PDF', 'pdf'],
              ['MCP', 'mcp'],
              ['Self-hostable', 'self-hosted'],
              ['Privacy', 'privacy'],
            ].map(([label, term]) => (
              <Link
                key={term}
                href={`/tools?q=${term}`}
                className="inline-flex min-h-10 items-center rounded-full border border-border bg-bg px-2.5 text-xs font-medium text-ink-2 transition-colors duration-200 hover:border-gold hover:text-gold sm:min-h-8"
              >
                {label}
              </Link>
            ))}
          </span>
        </div>
      </aside>
    </section>
  );
}
