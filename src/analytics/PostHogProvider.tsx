'use client'

import { useEffect, type ReactNode } from 'react'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'

function initPostHog() {
	const { href } = window.location
	if (href.includes('127.0.0.1') || href.includes('localhost')) return

	posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
		api_host:
			process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
		person_profiles: 'always',
		capture_pageview: 'history_change',
		capture_pageleave: true,
		disable_session_recording: true,
	})
}

export function PostHogProvider({ children }: { children: ReactNode }) {
	useEffect(initPostHog, [])

	return <PHProvider client={posthog}>{children}</PHProvider>
}
