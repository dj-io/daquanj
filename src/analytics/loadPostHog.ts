'use client'

import type { PostHog } from 'posthog-js'

/** The one PostHog client, once something has asked for it. */
let client: Promise<PostHog | undefined> | undefined

/**
 * PostHog, imported and started on first use rather than shipped with the
 * page, so analytics never delays a first paint. Resolves to `undefined` in
 * local development, where nothing is tracked.
 */
export function loadPostHog() {
	client ??= startPostHog()
	return client
}

async function startPostHog() {
	const { hostname } = window.location
	if (hostname === 'localhost' || hostname === '127.0.0.1') return undefined

	const { default: posthog } = await import('posthog-js')
	posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
		api_host:
			process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
		person_profiles: 'always',
		// Page views are captured by PostHogPageView.
		capture_pageview: false,
		capture_pageleave: true,
		disable_session_recording: true,
	})
	return posthog
}
