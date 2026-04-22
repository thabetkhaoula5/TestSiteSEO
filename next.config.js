/** @type {import('next').NextConfig} */
const nextConfig = {
  // Désactiver la vérification TypeScript pendant le build (optionnel)
  typescript: {
    ignoreBuildErrors: true,
  },
  // Désactiver ESLint pendant le build (optionnel)
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
      ],
    },
    {
      source: '/cours/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=3600, stale-while-revalidate=86400',
        },
      ],
    },
  ],
  // UNE SEULE fonction redirects avec TOUTES les redirections
  redirects: async () => [
    {
      source: '/cours/javascript-avance',
      destination: '/cours',
      permanent: true,
    },
    {
      source: '/ancien-cours',
      destination: '/cours',
      permanent: true,
    },
    {
      source: '/blog',
      destination: '/cours',
      permanent: true,
    },
    {
      source: '/blog/:path*',
      destination: '/cours',
      permanent: true,
    },
  ],
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  swcMinify: true,
};

module.exports = nextConfig;