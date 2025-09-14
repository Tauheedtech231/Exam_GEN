/** @type {import('next').NextConfig} */
const nextConfig = {
  // out/ folder generate karega
  output: 'export',

  // har route ke end me / add karega (e.g., /about/)
  trailingSlash: true,

  // images ka setup (static export me optimization off karna hi padega)
  images: {
    domains: ['edu.largifysolutions.com'],
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },

  // Exclude dynamic routes from static export
  outputFileTracingExcludes: {
    '/exam-generator': ['**/*']
  },
};

module.exports = nextConfig;
