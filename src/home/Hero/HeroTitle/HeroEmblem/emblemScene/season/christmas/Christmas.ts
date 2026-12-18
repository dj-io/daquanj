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

function pixelSolid(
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

// Only pixels fixed to the head hold snow; the swinging flop and pom-pom only
// stop it falling through.
function snowSolids({ avatar }: Medallion, hat: SantaHat): SnowSolid[] {
	const { rests } = avatar
	const covered = new Set(hat.voxels.map(({ x, y }) => cellOf(x, y)))
	const punk = Array.from({ length: rests.length / 3 }, (_, voxel) => ({
		x: rests[voxel * 3],
		y: rests[voxel * 3 + 1],
		side: Math.sign(rests[voxel * 3 + 2]),
	}))
		.filter(({ x, y }) => !covered.has(cellOf(x, y)))
		.map(({ x, y, side }) => pixelSolid(x, y, side, COIN_GRID.front, true))
	const worn = hat.voxels.flatMap(({ x, y, front, rig }) =>
		[1, -1].map((side) => pixelSolid(x, y, side, front, rig === 'head')),
	)
	return [...punk, ...worn]
}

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
			snowLedges(snowSolids(medallion, this.hat), radius, center),
		)
	}

	startSnow() {
		this.started = true
	}

	settleSnow() {
		this.started = this.settled = true
		this.snow.enableSettling()
	}

	applyWind(gust: Gust) {
		this.snow.applyWind(gust)
		this.hat.applyWind(gust)
	}

	step(seconds: number) {
		if (!this.started) return
		this.snow.step(seconds)
		this.hat.step(seconds)
		if (this.settled) this.breath.step(seconds)
	}

	dispose() {
		this.snow.dispose()
		this.breath.dispose()
	}
}
