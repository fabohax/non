import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteMetadata.siteUrl) return []

  return [{
    url: `${siteMetadata.siteUrl.replace(/\/$/, '')}/es`,
    lastModified: new Date(),
  }]
}
