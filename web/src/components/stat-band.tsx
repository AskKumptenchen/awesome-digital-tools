'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

function CountUp({ value, delay = 0 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -30px 0px' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.2,
      delay,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, delay]);

  return (
    <dd ref={ref} className="order-1 font-display text-[clamp(1.6rem,1.4rem+0.7vw,2rem)] font-medium leading-none text-ink">
      {display}
    </dd>
  );
}

export function StatBand({ stats }: { stats: { label: string; value: number }[] }) {
  return (
    <div className="border-b border-border">
      <dl className="m-0 grid grid-cols-2 gap-x-5 gap-y-4 py-4 md:grid-cols-4 md:gap-0 md:py-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex min-w-0 flex-col gap-0.5 md:border-l md:border-border md:px-5 md:first:border-l-0 md:first:pl-0 ${
              i === 0 ? '' : ''
            }`}
          >
            <dt className="order-2 text-[0.8125rem] font-medium leading-snug text-muted">{s.label}</dt>
            <CountUp value={s.value} delay={i * 0.08} />
          </div>
        ))}
      </dl>
    </div>
  );
}
