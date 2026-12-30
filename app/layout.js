import { siteUrl } from '@/lib/site';
import './base.css';
import './orbit.css';
import '../public/studio/reveal.css';
import localFont from 'next/font/local';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const geist = localFont({ src: '../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2', weight: '100 900' });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Srinivasan B | Full Stack & AI Developer',
    template: '%s | Srinivasan B',
  },
  description:
    'Portfolio of Srinivasan B, a Full Stack & AI Developer specializing in React, Next.js, Node.js and AI integrations. Explore projects, skills and experience.',
  keywords: [
    'Srinivasan B',
    'Full Stack & AI Developer',
    'MERN Developer',
    'Next.js Developer',
    'React Developer',
    'Portfolio',
    'Web Developer Coimbatore',
  ],
  authors: [{ name: 'Srinivasan B' }],
  creator: 'Srinivasan B',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`portfolio-theme dark-theme ${geist.className}`} suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (['/projects', '/recruiter'].includes(location.pathname) &&
                localStorage.getItem('portfolio-theme-green') === 'light') {
              document.body.classList.replace('dark-theme', 'light-theme');
            }
          } catch {}
        ` }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
