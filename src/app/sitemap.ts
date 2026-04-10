import { MetadataRoute } from 'next'
import { i18n } from '@/i18n/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://6k.ee'

  const routes = [
    '',
    '/veebidisain',
    '/arendus',
    '/fotograafia',
    '/ugc',
    '/turundus',
    '/sundmused',
    '/portfolio',
    '/meist',
    '/kontakt',
    '/kkk',
  ]

  const sitemapEntries: MetadataRoute.Sitemap = []

  i18n.locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.8,
      })
    })
  })

  return sitemapEntries
}
