import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/site/siteUrl'

/** Lets every crawler in and points it at the sitemap. */
export const SITE_ROBOTS: MetadataRoute.Robots = {
	rules: { userAgent: '*', allow: '/' },
	sitemap: `${SITE_URL}/sitemap.xml`,
}
