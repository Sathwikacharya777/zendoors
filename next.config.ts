/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Keep your existing experimental turbo config if you added it earlier
  experimental: {
    turbo: {
      root: '.',
    },
  },
};

export default nextConfig;