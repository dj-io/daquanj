'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { usePostHog } from 'posthog-js/react'

/** Captures a `$pageview` whenever the path or query changes. */
export function PostHogPageView() {
	const pathname = usePathname()
	const searchParams = useSearchParams()
	const posthog = usePostHog()

	useEffect(() => {
		if (!pathname || !posthog) return
		const query = searchParams.toString()
		const url = window.origin + pathname + (query ? `?${query}` : '')
		posthog.capture('$pageview', { $current_url: url })
	}, [pathname, searchParams, posthog])

	return null
}
