import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/site/siteUrl'

/** robots.txt: lets every crawler in and points it at the sitemap. */
export default function robots(): MetadataRoute.Robots {
	return {
		rules: { userAgent: '*', allow: '/' },
		sitemap: `${SITE_URL}/sitemap.xml`,
	}
}
