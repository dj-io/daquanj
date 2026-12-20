import type { FunnelShape } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/FunnelShape'

export type Visitor = {
	x: number
	y: number
	lane: number
	gatesPassed: number
	fallSpeed?: number
}

const MOST_ARRIVING_PER_SECOND = 26
const WALKING_SPEED = 120
const GRAVITY = 520
const FALLING_DRIFT = 30
const LANE_SPREAD = 0.85
const LOWEST_Y = 290

export class VisitorFlow {
	visitors: Visitor[] = []
	private arrivalsOwed = 0

	step(seconds: number, shape: FunnelShape, shares: number[]) {
		this.arrive(seconds, shape, shares[0])
		for (const visitor of this.visitors) {
			if (visitor.fallSpeed === undefined) {
				this.walk(visitor, seconds, shape, shares)
			} else {
				this.fall(visitor, seconds)
			}
		}
		this.visitors = this.visitors.filter(
			({ x, y }) => x < shape.right && y < LOWEST_Y,
		)
	}

	private arrive(seconds: number, shape: FunnelShape, share: number) {
		this.arrivalsOwed += seconds * MOST_ARRIVING_PER_SECOND * share
		for (; this.arrivalsOwed >= 1; this.arrivalsOwed -= 1) {
			const lane = (Math.random() * 2 - 1) * LANE_SPREAD
			this.visitors.push({
				x: shape.left,
				y: shape.centerY + lane * shape.halfHeightAt(shape.left),
				lane,
				gatesPassed: 0,
			})
		}
	}

	private walk(
		visitor: Visitor,
		seconds: number,
		shape: FunnelShape,
		shares: number[],
	) {
		visitor.x += WALKING_SPEED * seconds
		const nextStage = visitor.gatesPassed + 1
		const reachedGate =
			nextStage < shares.length && visitor.x >= shape.stageStart(nextStage)
		if (reachedGate) {
			visitor.gatesPassed = nextStage
			if (Math.random() >= shares[nextStage]) visitor.fallSpeed = 0
		}
		if (visitor.fallSpeed !== undefined) return
		visitor.y = shape.centerY + visitor.lane * shape.halfHeightAt(visitor.x)
	}

	private fall(visitor: Visitor, seconds: number) {
		visitor.fallSpeed = (visitor.fallSpeed ?? 0) + GRAVITY * seconds
		visitor.y += visitor.fallSpeed * seconds
		visitor.x += FALLING_DRIFT * seconds
	}
}
