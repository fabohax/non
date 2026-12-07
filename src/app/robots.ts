import { MetadataRoute } from 'next'
import siteMetadata from '@/data/siteMetadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(siteMetadata.siteUrl && {
      sitemap: `${siteMetadata.siteUrl.replace(/\/$/, '')}/sitemap.xml`,
      host: siteMetadata.siteUrl,
    }),
  }
}
