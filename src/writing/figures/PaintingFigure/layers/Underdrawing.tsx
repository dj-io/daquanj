'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The underdrawing: ribs and hatching. */
export function Underdrawing() {
	return (
		<>
		<g stroke={INK.chalk} opacity="0.38">
			{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
				<Stroke as='line'
					key={`rib-${index}`}
					x1={58}
					y1={168 + index * 11}
					x2={132}
					y2={154 + index * 10}
					strokeWidth={index % 3 === 0 ? 1.8 : 1.1}
					delay={180 + index * 40} />
			))}
			{[0, 1, 2, 3, 4, 5].map((index) => (
				<Stroke as='line'
					key={`grid-${index}`}
					x1={520 + index * 18}
					y1={430}
					x2={508 + index * 16}
					y2={610}
					strokeWidth="0.9"
					delay={520 + index * 50} />
			))}
		</g>
		</>
	)
}
