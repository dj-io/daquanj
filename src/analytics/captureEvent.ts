'use client'

import posthog from 'posthog-js'

/** Sends an event to PostHog with the session and page attached. */
export function captureEvent(
	eventName: string,
	properties?: Record<string, unknown>,
) {
	const now = new Date().getTime()
	posthog.capture(eventName, {
		$session_id: posthog.get_session_id(),
		$start_timestamp: now,
		$end_timestamp: now,
		$entry_current_url: window.location.href,
		...properties,
	})
}
