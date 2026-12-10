import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

const isProd = process.env.NODE_ENV === 'production'

module.exports = {
  images: {
    // AVIF first: about half WebP's size for the hero's poster, whose
    // scattered cubes and soft shadows are what WebP codes worst.
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return isProd
      ? [
          {
            source: '/privacy',
            destination: '/_not-found',
            permanent: false,
          },
          {
            source: '/terms',
            destination: '/_not-found',
            permanent: false,
          },
        ]
      : []
  },
}

export default nextConfig;
