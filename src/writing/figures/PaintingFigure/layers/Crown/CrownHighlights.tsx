'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** White highlights down each point. */
export function CrownHighlights() {
	return (
		<Stroke
			d="M 336 166 L 364 70 L 394 164 M 408 166 L 450 48 L 492 166 M 508 164 L 542 72 L 568 166"
			stroke={INK.white}
			strokeWidth="1.5"
			opacity="0.65"
			delay={420} />
	)
}
