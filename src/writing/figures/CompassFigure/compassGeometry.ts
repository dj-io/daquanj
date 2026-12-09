const DEGREES_PER_RADIAN = 180 / Math.PI
const LEG = 44
const REST_OPENING = 30 / DEGREES_PER_RADIAN

/** The compass drawing's proportions, in SVG units and radians. */
export const COMPASS_GEOMETRY = {
	degreesPerRadian: DEGREES_PER_RADIAN,
	/** Length of each leg, hinge to tip. */
	leg: LEG,
	/** How far the whole compass leans at rest. */
	restSpin: 15 / DEGREES_PER_RADIAN,
	/** The angle between the legs at rest. */
	restOpening: REST_OPENING,
	/** The angle between the legs as it falls, nearly shut. */
	closedOpening: 0.1,
	/** The circle the pencil tip traces at rest. */
	markRadius: 2 * LEG * Math.sin(REST_OPENING / 2),
	/** Where the needle tip stands in the view box. */
	origin: { x: 48, y: 62 },
}
