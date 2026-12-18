'use client'

import { captureEvent } from '@/analytics/captureEvent'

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
