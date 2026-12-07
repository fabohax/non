import storefront from '../../config/storefront.json'

const siteMetadata = {
  title: storefront.name,
  description: storefront.description,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  socialBanner: '/opengraph-image.jpg',
}

export default siteMetadata
