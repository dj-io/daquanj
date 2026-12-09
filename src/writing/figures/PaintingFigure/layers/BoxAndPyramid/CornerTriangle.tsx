'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The small triangle in the top-right corner. */
export function CornerTriangle() {
	return (
		<Stroke
			d="M 702 214 L 768 188 L 768 262 Z"
			stroke={INK.cyan}
			strokeWidth="2.2"
			delay={540} />
	)
}
