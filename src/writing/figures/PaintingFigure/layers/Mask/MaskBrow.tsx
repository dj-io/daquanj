'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function MaskBrow() {
	return (
		<Stroke
			d="M 142 250 C 188 232, 250 236, 318 268"
			stroke={INK.cyan}
			strokeWidth="1.4"
			opacity="0.7"
			delayMs={240} />
	)
}
