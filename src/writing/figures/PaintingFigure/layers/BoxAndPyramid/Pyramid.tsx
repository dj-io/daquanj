'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function Pyramid() {
	return (
		<>
			<Animated effect='float'>
				<Stroke
					d="M 610 690 L 762 698 L 684 548 Z"
					stroke={INK.blue}
					strokeWidth="2.6"
					delayMs={700} />
			</Animated>
		</>
	)
}
