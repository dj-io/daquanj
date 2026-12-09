'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The curve of the mask's chin. */
export function MaskChin() {
	return (
		<Stroke
			d="M 168 560 C 214 610, 286 608, 332 548"
			stroke={INK.ochre}
			strokeWidth="7"
			opacity="0.8"
			delay={640} />
	)
}
