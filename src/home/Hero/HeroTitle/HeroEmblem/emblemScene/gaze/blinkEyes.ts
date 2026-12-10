import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'

const SECONDS_OPEN = { least: 2.5, most: 6 }
const SECONDS_SHUT = 0.12
const DOUBLE_BLINK = { chance: 0.2, secondsOpen: 0.18 }

/**
 * Blinks the pixel-art way: for a moment the eyes' pixels take the colour
 * of the skin over them. Returns the step to call each frame.
 */
export function blinkEyes() {
	let secondsLeft = randomBetween(SECONDS_OPEN.least, SECONDS_OPEN.most)
	let shut = false

	return (seconds: number, { voxels, eyes }: Medallion) => {
		secondsLeft -= seconds
		if (secondsLeft > 0) return
		shut = !shut
		secondsLeft = shut ? SECONDS_SHUT : secondsUntilNextBlink()
		for (const voxel of eyes.blinking) {
			const mesh = voxels.meshes[voxels.meshOf[voxel]]
			const color = shut ? eyes.lidColor : voxels.restingColors[voxel]
			mesh.setColorAt(voxels.slotOf[voxel], color)
			if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
		}
	}
}

function secondsUntilNextBlink() {
	return Math.random() < DOUBLE_BLINK.chance
		? DOUBLE_BLINK.secondsOpen
		: randomBetween(SECONDS_OPEN.least, SECONDS_OPEN.most)
}
