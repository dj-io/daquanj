'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
	window.addEventListener('hashchange', onChange)
	return () => window.removeEventListener('hashchange', onChange)
}

function currentHash() {
	return decodeURIComponent(window.location.hash.slice(1))
}

export function useHeroHash() {
	return useSyncExternalStore(subscribe, currentHash, () => '')
}
