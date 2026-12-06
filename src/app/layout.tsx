import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { site } from '@/content/site';
import { DEFAULT_MODE, modeInitScript } from '@/lib/modes';
import '@/styles/tokens.css';
import '@/styles/modes.css';
import '@/styles/globals.css';

/* Same woff2 files the concept reel embeds (Google Fonts latin subsets, SIL OFL), self-hosted so builds need no network. */
const display = localFont({
  src: [
    { path: '../fonts/InterTight-400.woff2', weight: '400' },
    { path: '../fonts/InterTight-700.woff2', weight: '700' },
    { path: '../fonts/InterTight-900.woff2', weight: '900' },
  ],
  variable: '--font-display',
  display: 'swap',
});
const mono = localFont({
  src: [
    { path: '../fonts/JetBrainsMono-400.woff2', weight: '400' },
    { path: '../fonts/JetBrainsMono-700.woff2', weight: '700' },
  ],
  variable: '--font-mono',
  display: 'swap',
});
const led = localFont({
  src: [{ path: '../fonts/Doto-900.woff2', weight: '900' }],
  variable: '--font-led',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: site.title,
  description: `${site.name}, ${site.role} in ${site.city}. ${site.thesis}`,
  authors: [{ name: 'Krishanu Das' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0210',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${DEFAULT_MODE} ${display.variable} ${mono.variable} ${led.variable}`} suppressHydrationWarning>
      <head>
        {/* Static, allowlisted mode restore; runs before first paint to avoid a colour flash. */}
        <script dangerouslySetInnerHTML={{ __html: modeInitScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
