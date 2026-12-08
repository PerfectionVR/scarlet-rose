import type { MetadataRoute } from 'next'

import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/vault`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/petition`, changeFrequency: 'yearly', priority: 0.5 },
  ]
}
