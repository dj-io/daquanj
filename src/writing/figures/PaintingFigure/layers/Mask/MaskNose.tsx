'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The mask's nose. */
export function MaskNose() {
	return (
		<Stroke
			d="M 224 360 L 208 418 L 248 414 Z"
			stroke={INK.chalk}
			strokeWidth="2.4"
			delay={400} />
	)
}
