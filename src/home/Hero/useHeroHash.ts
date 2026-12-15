'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
	window.addEventListener('hashchange', onChange)
	return () => window.removeEventListener('hashchange', onChange)
}

function currentHash() {
	return decodeURIComponent(window.location.hash.slice(1))
}

/**
 * What the home page's hero shows, as the URL's `#` names it: a
 * project's slug (`grit`), your email (`contact`), or nothing for your
 * heading. The URL holds it, so any of them can be linked to. Empty on
 * the server, which has no `#`.
 */
export function useHeroHash() {
	return useSyncExternalStore(subscribe, currentHash, () => '')
}
