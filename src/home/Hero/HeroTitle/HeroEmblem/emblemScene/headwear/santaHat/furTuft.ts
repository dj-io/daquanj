import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// A pixel's cube, rounded most of the way to a ball, its surface lumped
// in and out by up to `lump` of a pixel: a clump of fur rather than a
// block. Each lump is a few overlapping waves of the surface's place, so
// where a cube's faces meet they move together and leave no seam.
const ROUNDING = { segments: 4, radius: 0.3 }
const LUMP = 0.09
const WAVES = [
	{ x: 5.3, y: 3.1, z: 4.4, phase: 0.6 },
	{ x: -3.7, y: 6.2, z: 2.9, phase: 2.3 },
	{ x: 4.1, y: -4.8, z: 5.6, phase: 4.1 },
]

/**
 * A clump of fur the size of one of the punk's pixels: a soft, lumpy
 * ball of a cube, for the hat's trim and pom-pom. Its normals stay the
 * smooth ones of the rounded cube, so light rolls over it softly and
 * the lumps show in its outline.
 */
export function furTuft() {
	const tuft = new RoundedBoxGeometry(
		1,
		1,
		1,
		ROUNDING.segments,
		ROUNDING.radius,
	)
	const positions = tuft.attributes.position
	const normals = tuft.attributes.normal
	for (let index = 0; index < positions.count; index++) {
		const x = positions.getX(index)
		const y = positions.getY(index)
		const z = positions.getZ(index)
		const lump =
			(LUMP / WAVES.length) *
			WAVES.reduce(
				(sum, wave) =>
					sum + Math.sin(wave.x * x + wave.y * y + wave.z * z + wave.phase),
				0,
			)
		positions.setXYZ(
			index,
			x + normals.getX(index) * lump,
			y + normals.getY(index) * lump,
			z + normals.getZ(index) * lump,
		)
	}
	tuft.computeBoundingSphere()
	return tuft
}
