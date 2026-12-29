import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ScrollProgress } from '@/components/scroll-progress';
import { MotionProvider } from '@/components/motion-provider';
import { themeScript } from '@/components/theme-toggle';
import { getStats } from '@/lib/data';
import { SITE_NAME, SITE_URL, asset } from '@/lib/site';

const manrope = localFont({
  src: '../fonts/manrope.woff2',
  variable: '--font-manrope',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
});

const bodoni = localFont({
  src: '../fonts/bodoni-moda.woff2',
  variable: '--font-bodoni',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
});

const plex = localFont({
  src: [
    { path: '../fonts/plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-plex',
  display: 'swap',
});

const stats = getStats();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${stats.total} tools with sources and dates`,
    template: `%s — ${SITE_NAME}`,
  },
  description: `A curated directory of ${stats.total} digital tools: open-source software, developer utilities, AI agents, MCP servers, public APIs, self-hosted apps. Structured data under CC0.`,
  applicationName: SITE_NAME,
  icons: { icon: [{ url: asset('/favicon.svg'), type: 'image/svg+xml' }] },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${stats.total} tools with sources and dates`,
    description: `A curated directory of ${stats.total} digital tools: open-source software, developer utilities, AI agents, MCP servers, public APIs, self-hosted apps. Structured data under CC0.`,
    images: [{ url: asset('/og.png'), width: 1200, height: 630, alt: `${SITE_NAME} — every tool here has a source and a date.` }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [asset('/og.png')],
  },
  alternates: {
    types: { 'application/atom+xml': asset('/feed.xml') },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { color: '#f8f6f0', media: '(prefers-color-scheme: light)' },
    { color: '#101110', media: '(prefers-color-scheme: dark)' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear().toString();

  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${bodoni.variable} ${plex.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MotionProvider>
          <div className="grain" aria-hidden="true" />
          <ScrollProgress />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">
            <div className="wrap">{children}</div>
          </main>
          <SiteFooter toolCount={stats.total} builtDate={stats.builtDate} year={year} />
        </MotionProvider>
      </body>
    </html>
  );
}
