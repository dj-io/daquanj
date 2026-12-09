import type { MetadataRoute } from 'next'
import { SITE_ROBOTS } from '@/site/siteRobots'

/** robots.txt. */
export default function robots(): MetadataRoute.Robots {
	return SITE_ROBOTS
}
