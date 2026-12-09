'use client'

import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The gold fill of the crown's three points. */
export function CrownBody() {
	return (
		<Reveal
			d="M 318 168 L 358 52 L 402 168 L 448 40 L 496 168 L 542 62 L 574 170 L 312 176 Z"
			fill={INK.gold}
			fillOpacity="0.88"
			stroke="none"
			delay={280} />
	)
}
