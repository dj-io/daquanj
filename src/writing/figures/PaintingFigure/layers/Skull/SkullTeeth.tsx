'use client'

import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The skull's row of teeth. */
export function SkullTeeth() {
	return (
		<>
			{[0, 1, 2, 3, 4].map((index) => (
				<Reveal as='rect'
					key={`upper-tooth-${index}`}
					x={114 + index * 10}
					y={128}
					width="7"
					height={12 + (index % 2) * 3}
					fill={INK.white}
					stroke={INK.field}
					strokeWidth="0.8"
					delay={480 + index * 40} />
			))}
		</>
	)
}
