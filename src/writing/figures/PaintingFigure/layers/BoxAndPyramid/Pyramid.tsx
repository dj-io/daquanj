'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The floating blue pyramid. */
export function Pyramid() {
	return (
		<>
			<Animated effect='float'>
				<Stroke
					d="M 610 690 L 762 698 L 684 548 Z"
					stroke={INK.blue}
					strokeWidth="2.6"
					delay={700} />
			</Animated>
		</>
	)
}
