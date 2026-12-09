'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The yellow band along the crown's base. */
export function CrownBand() {
	return (
		<Stroke
			d="M 318 174 C 380 186, 470 182, 580 170"
			stroke={INK.yellow}
			strokeWidth="3.4"
			delay={380} />
	)
}
