// components/JsonLd.tsx
interface JsonLdProps {
  type: 'Organization' | 'Course' | 'Article' | 'WebSite'
  data?: Record<string, any>
}

export default function JsonLd({ type, data = {} }: JsonLdProps) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://test-seo-site.vercel.app'

  const schemas: Record<string, any> = {
    Organization: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'E-Learning Pro',
      url: baseUrl,
      logo: `${baseUrl}/logo.svg`,
      sameAs: [
        'https://twitter.com/elearningpro',
        'https://facebook.com/elearningpro',
        'https://linkedin.com/company/elearningpro',
      ],
      ...data,
    },
    WebSite: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'E-Learning Pro',
      url: baseUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/recherche?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
      ...data,
    },
    Course: {
      '@context': 'https://schema.org',
      '@type': 'Course',
      provider: {
        '@type': 'Organization',
        name: 'E-Learning Pro',
        sameAs: baseUrl,
      },
      ...data,
    },
  }

  const schema = schemas[type]
  if (!schema) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}