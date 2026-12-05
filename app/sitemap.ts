import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects-data'
import { SITE_URL } from '@/lib/site-config'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date('2026-12-01'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-01'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date('2026-12-01'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...projectEntries,
  ]
}
