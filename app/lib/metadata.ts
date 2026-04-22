export const siteConfig = {
  name: 'E-Learning Pro',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://test-seo-site.vercel.app',
  ogImage: '/og-image.jpg',
  description: 'Apprenez le développement web avec nos cours complets. JavaScript, Python, React, Next.js et plus encore.',
  keywords: ['cours en ligne', 'développement web', 'JavaScript', 'Python', 'React', 'Next.js'],
  authors: [{ name: 'E-Learning Pro', url: 'https://test-seo-site.vercel.app' }],
}

export const defaultMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: `%s | ${siteConfig.name}`,
    default: siteConfig.name,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
}