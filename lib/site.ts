import type { Metadata } from 'next';

export const siteUrl = 'https://srinivasanb.vercel.app';

export function publicMetadata(path: string, title: string, description: string): Metadata {
  const images = [{
    url: new URL('/opengraph-image', siteUrl).href,
    width: 1200, height: 630, alt: 'Srinivasan B · Full Stack & AI Developer',
  }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', siteName: 'Srinivasan B Portfolio', locale: 'en_IN',
      url: new URL(path, siteUrl).href, title, description, images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
