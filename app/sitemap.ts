import { siteUrl } from '@/lib/site';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {

  return [
    { url: new URL('/recruiter', siteUrl).href, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
