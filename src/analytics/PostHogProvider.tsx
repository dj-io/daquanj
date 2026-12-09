'use client'

import { Suspense, useEffect, type ReactNode } from 'react'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { PostHogPageView } from '@/analytics/PostHogPageView'

/** Starts PostHog outside local development and tracks page views. */
export function PostHogProvider({ children }: { children: ReactNode }) {
	useEffect(initPostHog, [])

	return (
		<PHProvider client={posthog}>
			{/* Suspense keeps useSearchParams in the page view from
			    de-opting the whole app into client rendering. */}
			<Suspense fallback={null}>
				<PostHogPageView />
			</Suspense>
			{children}
		</PHProvider>
	)
}

function initPostHog() {
	const { href } = window.location
	if (href.includes('127.0.0.1') || href.includes('localhost')) return

	posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
		api_host:
			process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
		person_profiles: 'always',
		// Page views are captured manually by PostHogPageView.
		capture_pageview: false,
		capture_pageleave: true,
		disable_session_recording: true,
	})
}
