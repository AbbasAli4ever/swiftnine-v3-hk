/** @type {import('next').NextConfig} */
const nextConfig = { 
  images: {
    remotePatterns: [ 
      {
        protocol: 'https',
        hostname: 'fonts.googleapis.com', 
      },  
      { 
        protocol: 'https',
        hostname: 'fonts.gstatic.com',
      },
    ],
  },
  // Enable React 19 features
  reactStrictMode: true,
}

module.exports = nextConfig
