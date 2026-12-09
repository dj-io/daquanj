'use client'

import { CornerTriangle } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/CornerTriangle'
import { HeadInBox } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/HeadInBox'
import { InnerFrame } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/InnerFrame'
import { PezBox } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/PezBox'
import { Pyramid } from '@/writing/figures/PaintingFigure/layers/BoxAndPyramid/Pyramid'

/** The right side: a box seen side-on, a pyramid, a PEZ, yellow frames. */
export function BoxAndPyramid() {
	return (
		<>
		<g>
			<HeadInBox />
			<PezBox />
			<Pyramid />
			<CornerTriangle />
			<InnerFrame />
		</g>
		</>
	)
}
