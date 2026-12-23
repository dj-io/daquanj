const LONGEST_FRAME_SECONDS = 1 / 20

export class FrameLoop {
	private readonly onFrame: (seconds: number) => void
	private readonly visibility: IntersectionObserver
	private started = false
	private onScreen = true
	private request = 0
	private lastFrameAt: number | undefined
	private readonly tick = (now: number) => {
		const seconds = (now - (this.lastFrameAt ?? now)) / 1000
		this.lastFrameAt = now
		this.onFrame(Math.min(LONGEST_FRAME_SECONDS, seconds))
		this.request = this.onScreen ? requestAnimationFrame(this.tick) : 0
	}

	constructor(element: Element, onFrame: (seconds: number) => void) {
		this.onFrame = onFrame
		this.visibility = new IntersectionObserver(([entry]) => {
			this.onScreen = entry.isIntersecting
			if (this.onScreen && this.started) this.start()
		})
		this.visibility.observe(element)
	}

	start() {
		this.started = true
		if (this.request || !this.onScreen) return
		this.lastFrameAt = undefined
		this.request = requestAnimationFrame(this.tick)
	}

	dispose() {
		cancelAnimationFrame(this.request)
		this.visibility.disconnect()
	}
}
