type OnFrame = (now: number, seconds: number) => void

const LONGEST_FRAME_SECONDS = 1 / 20

export class FrameLoop {
	private readonly onFrame: OnFrame
	private readonly visibility: IntersectionObserver
	private started = false
	private onScreen = true
	private request = 0
	private lastFrameAt = 0
	private readonly tick = (now: number) => {
		const elapsed = (now - this.lastFrameAt) / 1000
		this.lastFrameAt = now
		this.onFrame(now, Math.min(LONGEST_FRAME_SECONDS, elapsed))
		this.request = this.onScreen ? requestAnimationFrame(this.tick) : 0
	}

	constructor(element: Element, onFrame: OnFrame, onResume: () => void) {
		this.onFrame = onFrame
		this.visibility = new IntersectionObserver(([entry]) => {
			this.onScreen = entry.isIntersecting
			if (!this.onScreen || !this.started) return
			onResume()
			this.start()
		})
		this.visibility.observe(element)
	}

	start() {
		this.started = true
		if (this.request || !this.onScreen) return
		this.lastFrameAt = performance.now()
		this.request = requestAnimationFrame(this.tick)
	}

	dispose() {
		cancelAnimationFrame(this.request)
		this.visibility.disconnect()
	}
}
