const listeners = new Set<() => void>()

export const heroHash = {
	read: () => decodeURIComponent(window.location.hash.slice(1)),
	subscribe: (listener: () => void) => {
		listeners.add(listener)
		window.addEventListener('hashchange', listener)
		return () => {
			listeners.delete(listener)
			window.removeEventListener('hashchange', listener)
		}
	},
	clear: () => {
		if (!window.location.hash) return
		const { pathname, search } = window.location
		window.history.pushState(window.history.state, '', pathname + search)
		listeners.forEach((listener) => listener())
	},
}
