const LEFT = 20
const RIGHT = 620
const CENTER_Y = 118
const WIDEST_HALF_HEIGHT = 66
const SLANT = 28

export class FunnelShape {
	readonly centerY = CENTER_Y
	readonly left = LEFT
	readonly right = RIGHT
	readonly bottom = CENTER_Y + WIDEST_HALF_HEIGHT
	readonly stageWidth: number
	readonly reached: number[]
	private readonly halfHeights: number[]

	constructor(shares: number[]) {
		this.stageWidth = (RIGHT - LEFT) / shares.length
		let reached = 1
		this.reached = shares.map((share) => (reached *= share))
		this.halfHeights = this.reached.map((each) => each * WIDEST_HALF_HEIGHT)
	}

	stageStart(stage: number) {
		return LEFT + this.stageWidth * stage
	}

	halfHeightAt(x: number) {
		const stage = Math.min(
			Math.max(Math.floor((x - LEFT) / this.stageWidth), 0),
			this.halfHeights.length - 1,
		)
		const into = x - this.stageStart(stage)
		const height = this.halfHeights[stage]
		if (stage === 0 || into >= SLANT) return height
		const before = this.halfHeights[stage - 1]
		return before + (height - before) * (into / SLANT)
	}

	outline() {
		const xs = [LEFT]
		for (let stage = 1; stage < this.halfHeights.length; stage++) {
			const gate = this.stageStart(stage)
			xs.push(gate, gate + SLANT)
		}
		xs.push(RIGHT)
		const edge = (side: number) =>
			xs.map((x) => `${x},${CENTER_Y + side * this.halfHeightAt(x - 0.01)}`)
		return [...edge(-1), ...edge(1).reverse()].join(' ')
	}
}
