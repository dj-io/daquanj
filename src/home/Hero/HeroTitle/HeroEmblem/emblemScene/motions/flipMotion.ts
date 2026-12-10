import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import { dampedSpring } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/dampedSpring'
import { placeMedallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'
import { progressThrough } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/progressThrough'

/** A hop, its height in medallion diameters, its timing in seconds. */
type Hop = { height: number; start: number; duration: number }

const FLIPS = {
	idle: {
		hops: [{ height: 0.14, start: 0, duration: 0.55 }],
		tipBackRadians: 0.22,
		turns: 1,
		turnSpring: { frequency: 9, damping: 0.62 },
		seconds: 1.5,
	},
	happy: {
		hops: [
			{ height: 0.42, start: 0, duration: 0.62 },
			{ height: 0.12, start: 0.64, duration: 0.3 },
		],
		tipBackRadians: 0.3,
		turns: 2,
		turnSpring: { frequency: 7.5, damping: 0.58 },
		seconds: 1.9,
	},
}

export type FlipMood = keyof typeof FLIPS

/**
 * Hops out of the slot and turns about its upright axis on a spring, so
 * it overshoots and rocks back like something with weight.
 */
export function flipMotion(
	medallion: Medallion,
	layout: EmblemLayout,
	mood: FlipMood,
): Motion {
	const { hops, tipBackRadians, turns, turnSpring, seconds } = FLIPS[mood]
	const highest = hops[0].height
	return (elapsed) => {
		const slot = layout.slot()
		const lift = hops.reduce((sum, hop) => sum + hopHeight(hop, elapsed), 0)
		placeMedallion(medallion, { ...slot, y: slot.y - lift * slot.diameter })
		const running = elapsed < seconds
		const turned = running ? dampedSpring(elapsed, turnSpring) : 1
		medallion.spin.rotation.set(
			-tipBackRadians * (lift / highest),
			2 * Math.PI * turns * turned,
			0,
		)
		return running
	}
}

// Up and down in a half sine.
function hopHeight({ height, start, duration }: Hop, elapsed: number) {
	const progress = progressThrough(elapsed, start, duration)
	return height * Math.sin(Math.PI * progress)
}
