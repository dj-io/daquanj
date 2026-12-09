'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { loadPostHog } from '@/analytics/loadPostHog'

/**
 * Captures a `$pageview` on every page the reader lands on. It runs after
 * hydration, so PostHog loads once the page has painted. Nothing on the
 * site changes only the query, so the path alone marks a new page; the
 * query (`?role=`) still goes in the URL sent.
 */
export function PostHogPageView() {
	const pathname = usePathname()

	useEffect(() => {
		const url = window.location.href
		void loadPostHog().then((posthog) =>
			posthog?.capture('$pageview', { $current_url: url }),
		)
	}, [pathname])

	return null
}
