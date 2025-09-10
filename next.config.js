/** @type {import('next').NextConfig} */
const nextConfig = {
  // out/ folder generate karega
  output: 'export',

  // har route ke end me / add karega (e.g., /about/)
  trailingSlash: true,

  // images ka setup (static export me optimization off karna hi padega)
  images: {
    domains: ['edu.largifysolutions.com'], // agar aap external images le rahe ho
    formats: ['image/avif', 'image/webp'],
    unoptimized: true, // export mode me required hai
  },
  
  // Exclude dynamic routes from static export
  // This will prevent the build from trying to prerender dynamic routes
  experimental: {
    // This allows certain pages to be dynamic even in static export
    outputFileTracingExcludes: {
      '/exam-generator': ['**/*']
    },
  },
};

module.exports = nextConfig;
