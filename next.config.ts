import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	// Every page's metadata is static, so there's nothing to stream: put it
	// in <head> for every client, not only the crawlers Next lists. Streamed
	// metadata lands in <body>, where Lighthouse and some unfurlers miss it.
	htmlLimitedBots: /.*/,
	experimental: {
		// The site's CSS is one small Tailwind file (about 13 KB gzipped).
		// Inlined, a phone paints from the HTML alone instead of waiting a
		// round trip for the stylesheet.
		inlineCss: true,
	},
}

export default nextConfig
