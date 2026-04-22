// components/PageViewTracker.tsx
'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export default function PageViewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-2JGL87FX4N'

  useEffect(() => {
    if (typeof window === 'undefined' || !window.gtag) return

    // Construire l'URL complète avec les paramètres de recherche
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')

    // Envoyer la page vue à Google Analytics
    window.gtag('config', GA_ID, {
      page_path: url,
      page_title: document.title,
      page_location: window.location.href,
      send_to: GA_ID,
    })

    // Log en développement
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 GA4 Pageview:', { url, title: document.title })
    }
  }, [pathname, searchParams, GA_ID])

  return null
}