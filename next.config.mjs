/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      // Ensuring the dev server handles local connections correctly
    }
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
