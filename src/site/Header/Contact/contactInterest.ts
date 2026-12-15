const channel = new EventTarget()
const INTEREST = 'interest'

/**
 * Visitors showing interest in getting in touch: pointing at, or focusing,
 * the contact action. `subscribe` returns the unsubscribe.
 */
export const contactInterest = {
	show: () => {
		channel.dispatchEvent(new Event(INTEREST))
	},
	subscribe: (listener: () => void) => {
		channel.addEventListener(INTEREST, listener)
		return () => channel.removeEventListener(INTEREST, listener)
	},
}
