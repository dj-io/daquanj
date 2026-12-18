'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
	window.addEventListener('hashchange', onChange)
	return () => window.removeEventListener('hashchange', onChange)
}

function currentHash() {
	return decodeURIComponent(window.location.hash.slice(1))
}

// The URL's `#` decides what the hero shows: a project slug (`grit`), `contact`
// for your email, or nothing for your heading, so any of them can be linked to.
// Empty on the server, which has no `#`.
export function useHeroHash() {
	return useSyncExternalStore(subscribe, currentHash, () => '')
}
