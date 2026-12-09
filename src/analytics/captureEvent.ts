'use client'

import { loadPostHog } from '@/analytics/loadPostHog'

/** Sends an event to PostHog with the session and page attached. */
export function captureEvent(
	eventName: string,
	properties?: Record<string, unknown>,
) {
	const now = new Date().getTime()
	const page = window.location.href
	void loadPostHog().then((posthog) =>
		posthog?.capture(eventName, {
			$session_id: posthog.get_session_id(),
			$start_timestamp: now,
			$end_timestamp: now,
			$entry_current_url: page,
			...properties,
		}),
	)
}
