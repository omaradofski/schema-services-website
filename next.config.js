/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  // Redirections 301 pour conservation SEO
  async redirects() {
    return [
      // Pages principales
      { source: '/about-us', destination: '/a-propos', permanent: true },
      { source: '/cgv', destination: '/conditions-generales', permanent: true },
      { source: '/privacy', destination: '/confidentialite', permanent: true },
      { source: '/cookie-policy', destination: '/politique-cookies', permanent: true },
      { source: '/help', destination: '/aide', permanent: true },
      
      // Pages produits
      { source: '/shop/schemas-moins-de-100-m2-6', destination: '/produits/schemas-moins-de-100-m2', permanent: true },
      { source: '/shop/schemas-100-200-m2-8', destination: '/produits/schemas-100-200-m2', permanent: true },
      { source: '/shop/schemas-200-a-350-m2-9', destination: '/produits/schemas-200-a-350-m2', permanent: true },
      { source: '/shop/cart', destination: '/panier', permanent: true },
      
      // Blog (conserver la structure)
      { source: '/blog/:slug*', destination: '/blog/:slug*', permanent: true },
    ];
  },

  // Headers de sécurité et performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  },

  // Optimisation des images
  images: {
    formats: ['image/avif', 'image/webp'],
    domains: [], // Ajouter les domaines d'images si nécessaire
  },

  // Compression
  compress: true,

  // Production optimisations
  productionBrowserSourceMaps: false,
}

module.exports = nextConfig

