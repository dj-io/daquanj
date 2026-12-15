/** Easing curves: each maps progress, 0 to 1, to eased progress. */
export const EASE = {
	outCubic: (t: number) => 1 - (1 - t) ** 3,
	/** Close to the site's glide, `cubic-bezier(0.22, 1, 0.36, 1)`. */
	outQuint: (t: number) => 1 - (1 - t) ** 5,
	inOutSine: (t: number) => (1 - Math.cos(Math.PI * t)) / 2,
}
