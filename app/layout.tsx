import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import RuntimeScripts from '@/components/runtime/RuntimeScripts';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: siteConfig.favicon,
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

// Runs while the page is still being read, before anything is drawn:
// 1. dark mode, so a dark-mode visitor never sees the light page first;
// 2. on a slow connection, a tap on a button is kept until the main script
//    (public/portfolio.runtime.js) is ready, then passed on.
const earlyScript = `(function(){
  try {
    var s = localStorage.getItem('zcreative-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (s === 'dark' || (!s && systemDark)) {
      document.documentElement.setAttribute('data-theme','dark');
    }
  } catch (e) {}
  var held = null;
  function hold(e) {
    var t = e.target.closest && e.target.closest('button,[onclick],[role="button"]');
    if (!t) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (held) held.removeAttribute('aria-busy');
    held = t;
    t.setAttribute('aria-busy','true');
  }
  document.addEventListener('click', hold, true);
  window.__pageReady = function () {
    document.removeEventListener('click', hold, true);
    window.__pageReady = null;
    if (held) { held.removeAttribute('aria-busy'); held.click(); }
  };
})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Preload the LCP hero image for a faster Largest Contentful Paint. */}
        <link
          rel="preload"
          as="image"
          href="/images/avatar-hero.webp"
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body className="overflow-x-hidden">
        {children}
        <RuntimeScripts />
      </body>
    </html>
  );
}
