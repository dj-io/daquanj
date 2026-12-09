'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The two strokes of the skull's dome. */
export function SkullDome() {
	return (
		<>
			<Stroke
				d="M 78 78 C 62 42, 96 16, 138 22 C 178 28, 206 58, 198 96 C 192 138, 150 162, 108 152 C 70 142, 58 112, 78 78 Z"
				stroke={INK.chalk}
				strokeWidth="3.2"
				delay={120} />
			<Stroke
				d="M 84 84 C 70 50, 104 24, 140 30 C 174 36, 196 64, 190 98"
				stroke={INK.white}
				strokeWidth="1.4"
				opacity="0.7"
				delay={200} />
		</>
	)
}
