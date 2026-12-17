/** One frame: its time, and the seconds since the last. */
type OnFrame = (now: number, seconds: number) => void

// After a stall or a hidden tab, a frame moves time on no more than this.
const LONGEST_FRAME_SECONDS = 1 / 20

/**
 * Calls `onFrame` every animation frame once started, but only while
 * `element` is on screen: off it, it stops asking for frames; back on,
 * it calls `onResume` and carries on.
 */
export class FrameLoop {
	private readonly onFrame: OnFrame
	private readonly visibility: IntersectionObserver
	private started = false
	private onScreen = true
	private request = 0
	private lastFrameAt = 0
	// An arrow, so it keeps `this` as the browser calls it.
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

	/** Runs it from now on, if it isn't already. */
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
