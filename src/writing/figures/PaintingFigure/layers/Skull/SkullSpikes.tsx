'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The spikes standing up off the dome. */
export function SkullSpikes() {
	return (
		<>
			{[0, 1, 2, 3, 4, 5, 6].map((index) => (
				<Stroke as='line'
					key={`spike-${index}`}
					x1={100 + index * 14}
					y1={36 - (index % 2) * 6}
					x2={92 + index * 15}
					y2={8 - (index % 3) * 8}
					stroke={INK.chalk}
					strokeWidth="1.6"
					delay={240 + index * 30} />
			))}
		</>
	)
}
