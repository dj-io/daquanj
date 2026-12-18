'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function SkullNose() {
	return (
		<Stroke
			d="M 128 96 L 122 118 L 142 116"
			stroke={INK.chalk}
			strokeWidth="1.8"
			delayMs={400} />
	)
}
