'use client'

import { captureEvent } from '@/analytics/captureEvent'

// `location` is where the link was, such as 'footer' or 'hero_statement'.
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
