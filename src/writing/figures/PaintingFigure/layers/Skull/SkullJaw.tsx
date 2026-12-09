'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The line of the skull's jaw. */
export function SkullJaw() {
	return (
		<Stroke as='line'
			x1="96"
			y1="64"
			x2="168"
			y2="118"
			stroke={INK.red}
			strokeWidth="2.4"
			delay={560} />
	)
}
