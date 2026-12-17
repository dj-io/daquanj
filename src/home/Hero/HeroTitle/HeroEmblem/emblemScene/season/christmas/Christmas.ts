import type { Scene } from 'three'
import type { Gust } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/gust/Gust'
import { COIN_GRID } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/coinGrid'
import type { Medallion } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/medallion/Medallion'
import { SantaHat } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/headwear/santaHat/SantaHat'
import { ColdBreath } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/ColdBreath'
import { Snowfall } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/snow/Snowfall'
import {
	snowLedges,
	type SnowSolid,
} from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/christmas/snow/snowLedges'

const cellOf = (x: number, y: number) => `${Math.round(x)},${Math.round(y)}`

// A pixel standing on a face, from the face out to its `front`, on the
// front face (`side` 1) or the back (-1).
function faceSolid(
	x: number,
	y: number,
	side: number,
	front: number,
	steady: boolean,
): SnowSolid {
	const [near, far] = [COIN_GRID.face * side, front * side].sort(
		(a, b) => a - b,
	)
	return { x, y, near, far, steady }
}

// What snow can land on: the avatar's pixels the hat leaves showing and
// the hat's own, on both faces. Only what sits still on the head holds
// snow; the flop and pom-pom swing, so snow only can't fall through them.
function solidsUnder({ avatar }: Medallion, hat: SantaHat): SnowSolid[] {
	const { rests } = avatar
	const covered = new Set(hat.voxels.map(({ x, y }) => cellOf(x, y)))
	const punk = Array.from({ length: rests.length / 3 }, (_, voxel) => ({
		x: rests[voxel * 3],
		y: rests[voxel * 3 + 1],
		side: Math.sign(rests[voxel * 3 + 2]),
	}))
		.filter(({ x, y }) => !covered.has(cellOf(x, y)))
		.map(({ x, y, side }) => faceSolid(x, y, side, COIN_GRID.front, true))
	const worn = hat.voxels.flatMap(({ x, y, front, rig }) =>
		[1, -1].map((side) => faceSolid(x, y, side, front, rig === 'head')),
	)
	return [...punk, ...worn]
}

/**
 * Christmas round the medallion: the punk's Santa hat, for the medallion
 * to wear in place of its cap, so the avatar forms wearing it; snow from
 * the moment the intro starts (`start`); and once it's at rest, snow
 * settling on it for the rest of the visit and its breath showing in the
 * cold (`settle`).
 */
export class Christmas {
	readonly hat: SantaHat
	private readonly snow: Snowfall
	private readonly breath: ColdBreath
	private started = false
	private settled = false

	constructor(scene: Scene, medallion: Medallion) {
		this.hat = new SantaHat(medallion)
		this.breath = new ColdBreath(scene, medallion)
		const { radius, center } = medallion
		this.snow = new Snowfall(
			scene,
			medallion,
			snowLedges(solidsUnder(medallion, this.hat), radius, center),
		)
	}

	/** Starts the snow falling. */
	start() {
		this.started = true
	}

	/** At rest: snow settles where it lands, and the breath shows. */
	settle() {
		this.started = this.settled = true
		this.snow.settle()
	}

	/** Air from the pointer, blowing the snow and the hat's flop about. */
	blow(gust: Gust) {
		this.snow.blow(gust)
		this.hat.blow(gust)
	}

	step(seconds: number) {
		if (!this.started) return
		this.snow.step(seconds)
		this.hat.step(seconds)
		if (this.settled) this.breath.step(seconds)
	}

	/** Its snow and breath; the hat goes with the medallion wearing it. */
	dispose() {
		this.snow.dispose()
		this.breath.dispose()
	}
}
