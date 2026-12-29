import type { ReactNode } from 'react';

/** CSS-only route transition: content is visible in HTML and animates in when navigation swaps it. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
