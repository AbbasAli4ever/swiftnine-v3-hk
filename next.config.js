/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'fonts.googleapis.com' },
      { protocol: 'https', hostname: 'fonts.gstatic.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], 
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  reactStrictMode: true,
  compress: true,

  // 🚀 IMPORTANT: stop shipping legacy JS
  experimental: {
    legacyBrowsers: false,
  },

  // Smaller GSAP bundle
  modularizeImports: {
    gsap: {
      transform: 'gsap/{{member}}',
    },
  },
}

module.exports = nextConfig
