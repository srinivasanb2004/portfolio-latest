import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { siteUrl } from '@/lib/site';

// Generate a complete HTML document at build time. The animation owns its DOM
// and stylesheet, independent of the React layouts used by the other routes.
export const dynamic = 'force-static';

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  mainEntity: {
    '@type': 'Person',
    name: 'Srinivasan B',
    url: siteUrl,
    jobTitle: 'Full Stack & AI Developer',
    email: 'bsrinivasan2004@gmail.com',
    address: {
      '@type': 'PostalAddress', addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu', addressCountry: 'IN',
    },
    sameAs: ['https://www.linkedin.com/in/srinivasan2004/', 'https://github.com/Srinivasanb2004'],
    knowsAbout: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Optical character recognition'],
  },
};

export async function GET() {
  const document = await readFile(join(process.cwd(), 'app', 'studio.html'), 'utf8');
  const html = document.replaceAll('{{siteUrl}}', siteUrl)
    .replace('{{profile}}', () => JSON.stringify(profile).replaceAll('<', '\\u003c'));
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
