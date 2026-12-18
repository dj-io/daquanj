const DEGREES_PER_RADIAN = 180 / Math.PI
const LEG = 44
const REST_OPENING = 30 / DEGREES_PER_RADIAN

// SVG units and radians.
export const COMPASS_GEOMETRY = {
	degreesPerRadian: DEGREES_PER_RADIAN,
	leg: LEG,
	restSpin: 15 / DEGREES_PER_RADIAN,
	restOpening: REST_OPENING,
	closedOpening: 0.1,
	markRadius: 2 * LEG * Math.sin(REST_OPENING / 2),
	origin: { x: 48, y: 62 },
}
