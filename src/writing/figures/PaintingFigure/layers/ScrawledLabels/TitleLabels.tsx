'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { Scrawl } from '@/writing/figures/PaintingFigure/paint/Scrawl'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The title scrawled across the top: RAMESES II, struck through and repeated, and the crown's copyright. */
export function TitleLabels() {
	return (
		<>
			<Scrawl x={198} y={62} color={INK.chalk} size={34} tilt={-8} delay={80}>
				RAMESES II
			</Scrawl>
			<Stroke as='line'
				x1="196"
				y1="68"
				x2="468"
				y2="50"
				stroke={INK.red}
				strokeWidth="5"
				delay={220} />
			<Scrawl x={228} y={102} color={INK.yellow} size={26} tilt={-4} delay={140}>
				RAMESES II
			</Scrawl>
			<Scrawl x={448} y={128} color={INK.cyanHot} size={22} tilt={6} delay={180}>
				CROWN COPYRIGHT
			</Scrawl>
			<Scrawl x={472} y={146} color={INK.cyan} size={24} delay={200}>
				©
			</Scrawl>
			<Scrawl x={428} y={258} color={INK.cyan} size={16} delay={220} textAnchor="middle">
				CROWN
			</Scrawl>
		</>
	)
}
