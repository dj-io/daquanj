'use client'

import { captureEvent } from '@/analytics/captureEvent'

/**
 * Records a click on one of the site's outbound or section links.
 * @param location where the link was: 'footer', 'hero_statement'.
 */
export function trackLinkClick(
	link: { name: string; url: string },
	location: string,
) {
	captureEvent('social_link_clicked', {
		platform: link.name,
		url: link.url,
		location,
	})
}
