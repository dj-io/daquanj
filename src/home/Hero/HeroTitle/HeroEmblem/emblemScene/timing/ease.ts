export const EASE = {
	outCubic: (t: number) => 1 - (1 - t) ** 3,
	outQuint: (t: number) => 1 - (1 - t) ** 5,
	inOutSine: (t: number) => (1 - Math.cos(Math.PI * t)) / 2,
}
