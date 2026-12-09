'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The three cyan strokes that draw the points. */
export function CrownPoints() {
	return (
		<>
			<Stroke
				d="M 328 170 L 360 58 L 398 168"
				stroke={INK.cyanHot}
				strokeWidth="6.2" />
			<Stroke
				d="M 392 172 L 448 36 L 504 170"
				stroke={INK.cyan}
				strokeWidth="6.8" />
			<Stroke
				d="M 496 168 L 544 48 L 578 172"
				stroke={INK.cyanHot}
				strokeWidth="6.2"
				delay={320} />
		</>
	)
}
