'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
	const query = window.matchMedia(QUERY)
	query.addEventListener('change', onChange)
	return () => query.removeEventListener('change', onChange)
}

function getSnapshot() {
	return window.matchMedia(QUERY).matches
}

function getServerSnapshot() {
	return false
}

/**
 * Hydration-safe reduced-motion check. Motion's useReducedMotion reads
 * matchMedia during the first client render, which disagrees with the server
 * and leaves stale SSR attributes in the DOM. Here hydration uses the server
 * snapshot (false), then React re-renders with the real preference and keeps
 * it in sync when the OS setting changes.
 */
export function usePrefersReducedMotion(): boolean {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
