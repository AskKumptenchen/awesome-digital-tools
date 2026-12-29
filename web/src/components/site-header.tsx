'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { NAV, SITE_NAME } from '@/lib/site';
import { ThemeToggle } from './theme-toggle';

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [headerH, setHeaderH] = useState(72);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (headerRef.current) setHeaderH(headerRef.current.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled} ref={headerRef}>
      <div className="masthead-strip wrap" aria-hidden="true">
        <span>
          Independent <span className="dot">·</span> CC0 data
        </span>
        <span>
          No paid placement <span className="dot">·</span> No sponsors
        </span>
      </div>
      <div className="wrap bar">
        <Link className="brand" href="/">
          <span className="brand-mark">{SITE_NAME}</span>
          <span className="brand-sub hidden xl:inline">Issue 2026</span>
        </Link>

        <nav className="nav hidden lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              className="link-underline"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle showLabel={false} className="min-h-11 w-11 px-0" />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <motion.span
              className="flex items-center gap-2"
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" focusable="false">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </motion.span>
            <span className="menu-label">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <>
                  <motion.div
                    key="scrim"
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
                    style={{ top: headerH }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                  />
                  <motion.nav
                    key="panel"
                    id="mobile-nav"
                    className="mobile-nav lg:hidden"
                    aria-label="Mobile primary"
                    style={{ top: headerH + 8 }}
                    initial={{ opacity: 0, y: -10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.26, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <ul>
                      {NAV.map((item, i) => (
                        <motion.li
                          key={item.href}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + i * 0.045, duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
                        >
                          <Link href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                            {item.label}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.nav>
                </>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </header>
  );
}
