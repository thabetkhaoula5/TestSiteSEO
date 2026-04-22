// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { Suspense } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import PageViewTracker from '@/components/PageViewTracker'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0070f3',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://test-seo-site.vercel.app'),
  
  title: {
    template: '%s | E-Learning Pro',
    default: 'E-Learning Pro - Cours en ligne pour développeurs',
  },
  
  description: 'Apprenez le développement web avec nos cours complets. JavaScript, Python, React, Next.js et plus encore. Formateurs experts et projets pratiques.',
  
  keywords: ['cours en ligne', 'développement web', 'JavaScript', 'Python', 'React', 'Next.js', 'formation', 'e-learning'],
  
  authors: [{ name: 'E-Learning Pro', url: 'https://test-seo-site.vercel.app' }],
  creator: 'E-Learning Pro',
  publisher: 'E-Learning Pro',
  
  alternates: {
    canonical: '/',
    languages: {
      'fr-FR': '/',
    },
  },
  
  openGraph: {
    title: 'E-Learning Pro - Cours en ligne pour développeurs',
    description: 'Apprenez le développement web avec nos cours complets. JavaScript, Python, React, Next.js et plus encore.',
    url: '/',
    siteName: 'E-Learning Pro',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'E-Learning Pro - Plateforme de cours en ligne',
      },
    ],
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'E-Learning Pro',
    description: 'Cours en ligne pour développeurs',
    images: ['/og-image.jpg'],
    creator: '@elearningpro',
  },
  
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || 'AjMoP8idTKY-fz73jK8EModGYGm7u3zitzlpEG-HvAk',
  },
  
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  
  manifest: '/manifest.json',
  category: 'education',
  
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-2JGL87FX4N'

  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Google Analytics 4 */}
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                page_path: window.location.pathname,
                cookie_flags: 'SameSite=None;Secure',
                send_page_view: true
              });
            `,
          }}
        />
      </head>
      
      <body className="bg-white text-gray-900 antialiased">
        <JsonLd type="Organization" />
        
        <Header />
        
        {/* Suspense requis pour useSearchParams() dans PageViewTracker */}
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        
        <main className="min-h-screen pt-20">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  )
}