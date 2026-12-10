import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/buildMedallion'
import type { EmblemLayout } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/EmblemLayout'
import type { Motion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/motions/Motion'
import type { Scatter } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/poseVoxels'
import { dampedSpring } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/dampedSpring'
import { EASE } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/ease'
import { placeMedallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/placeMedallion'
import { poseVoxels } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/poseVoxels'
import { randomBetween } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/random/randomBetween'
import { progressThrough } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/timing/progressThrough'
import { PUNK_PIXELS } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/punkPixels'

const BURST_SECONDS = 0.4
const HOMECOMING_SECONDS = { first: 0.7, last: 1, duration: 0.55 }
const SWIRL_RADIANS = 1.6
const FLING = {
	outInRadii: { least: 1.3, most: 3.6 },
	offFaceInPixels: { least: 10, most: 90 },
	strayRadians: 0.35,
}
const DISC_SINK = { depth: 0.1, seconds: 1.3 }
const SPIN = { start: 1, frequency: 9, damping: 0.5 }
const SECONDS = 2.5

/**
 * The hover: the pixels burst off the disc toward the eye, swirl, and
 * come home one by one as the medallion spins once and rocks to rest.
 */
export function burstMotion(
	medallion: Medallion,
	layout: EmblemLayout,
): Motion {
	const scatter = burstScatter(medallion)
	const { first, last, duration } = HOMECOMING_SECONDS
	const homeStarts = Float32Array.from({ length: medallion.count }, () =>
		randomBetween(first, last),
	)
	const swirlSeconds = last + duration

	return (elapsed) => {
		placeMedallion(medallion, layout.slot())
		const out = EASE.outCubic(progressThrough(elapsed, 0, BURST_SECONDS))
		const home = (voxel: number) =>
			EASE.outCubic(progressThrough(elapsed, homeStarts[voxel], duration))
		poseVoxels(
			medallion,
			scatter,
			(voxel) => out * (1 - home(voxel)),
			SWIRL_RADIANS *
				EASE.inOutSine(progressThrough(elapsed, 0, swirlSeconds)),
		)
		const sunk = Math.sin(
			Math.PI * progressThrough(elapsed, 0, DISC_SINK.seconds),
		)
		medallion.disc.scale.setScalar(1 - DISC_SINK.depth * sunk)

		const running = elapsed < SECONDS
		const spun = running
			? dampedSpring(Math.max(0, elapsed - SPIN.start), SPIN)
			: 1
		medallion.spin.rotation.set(0, 2 * Math.PI * spun, 0)
		return running
	}
}

// Each pixel flung out roughly the way it lies from the centre, off its
// own face, tumbling.
function burstScatter({ rests, count }: Medallion): Scatter {
	const offsets = new Float32Array(count * 3)
	const tumbles = new Float32Array(count * 3)
	const { outInRadii, offFaceInPixels, strayRadians } = FLING
	for (let voxel = 0; voxel < count; voxel++) {
		const at = voxel * 3
		const angle =
			Math.atan2(rests[at + 1], rests[at]) +
			randomBetween(-strayRadians, strayRadians)
		const outInRadius = randomBetween(outInRadii.least, outInRadii.most)
		const out = outInRadius * PUNK_PIXELS.radius
		const off = randomBetween(offFaceInPixels.least, offFaceInPixels.most)
		offsets.set(
			[
				Math.cos(angle) * out,
				Math.sin(angle) * out,
				Math.sign(rests[at + 2]) * off,
			],
			at,
		)
		tumbles.set([0, 0, 0].map(() => randomBetween(-1, 1) * Math.PI), at)
	}
	return { offsets, tumbles }
}
