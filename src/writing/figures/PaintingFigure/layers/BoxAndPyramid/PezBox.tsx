'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The box of the PEZ. */
export function PezBox() {
	return (
		<Stroke
			d="M 590 430 L 734 424 L 742 508 L 584 518 Z"
			stroke={INK.magenta}
			strokeWidth="1.8"
			delay={620} />
	)
}
