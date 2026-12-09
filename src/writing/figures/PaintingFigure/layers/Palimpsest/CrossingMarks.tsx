'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The long red, blue and cyan marks crossing the canvas. */
export function CrossingMarks() {
	return (
		<>
			<Stroke
				d="M 48 36 C 220 180, 430 360, 772 700"
				stroke={INK.red}
				strokeWidth="3.4"
				delay={160} />
			<Animated as='path' effect='drift'
				d="M 70 680 C 240 500, 470 280, 760 90"
				stroke={INK.blue}
				strokeWidth="2.2"
				strokeDasharray="7 11" />
			<Stroke
				d="M 90 120 C 280 8, 540 8, 760 140"
				stroke={INK.cyan}
				strokeWidth="1.8"
				opacity="0.85"
				delay={240} />
		</>
	)
}
