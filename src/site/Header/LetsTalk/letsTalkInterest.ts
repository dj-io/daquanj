const channel = new EventTarget()
const INTEREST = 'interest'

export const letsTalkInterest = {
	show: () => {
		channel.dispatchEvent(new Event(INTEREST))
	},
	subscribe: (listener: () => void) => {
		channel.addEventListener(INTEREST, listener)
		return () => channel.removeEventListener(INTEREST, listener)
	},
}
