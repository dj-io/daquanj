import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

const SECONDS_OPEN = { least: 2.5, most: 6 }
const SECONDS_SHUT = 0.12
const DOUBLE_BLINK = { chance: 0.2, secondsOpen: 0.18 }

function secondsOpen() {
	return randomBetween(SECONDS_OPEN.least, SECONDS_OPEN.most)
}

function secondsUntilNextBlink() {
	return Math.random() < DOUBLE_BLINK.chance
		? DOUBLE_BLINK.secondsOpen
		: secondsOpen()
}

/**
 * The punk's blinking, the pixel-art way: now and then its eyes' pixels
 * take the colour of the skin over them for a moment, sometimes twice in
 * quick succession. Advance it with `step`.
 */
export class Blinking {
	private readonly medallion: Medallion
	private secondsLeft = secondsOpen()
	private shut = false

	constructor(medallion: Medallion) {
		this.medallion = medallion
	}

	/** Blinks now, as attention moves. */
	blink() {
		this.shut = false
		this.secondsLeft = 0
	}

	step(seconds: number) {
		this.secondsLeft -= seconds
		if (this.secondsLeft > 0) return
		this.shut = !this.shut
		this.secondsLeft = this.shut ? SECONDS_SHUT : secondsUntilNextBlink()
		this.medallion.avatar.setEyesShut(this.shut)
	}
}
