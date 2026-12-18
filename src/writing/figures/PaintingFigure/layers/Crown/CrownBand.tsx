'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function CrownBand() {
	return (
		<Stroke
			d="M 318 174 C 380 186, 470 182, 580 170"
			stroke={INK.yellow}
			strokeWidth="3.4"
			delayMs={380} />
	)
}
