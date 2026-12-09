'use client'

import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The mask's mouth: its dark fill, teeth and lip line. */
export function MaskMouth() {
	return (
		<>
			<Reveal
				d="M 148 448 L 328 436 L 336 498 L 140 512 Z"
				fill={INK.field}
				stroke={INK.red}
				strokeWidth="3.2"
				delay={480} />
			{[0, 1, 2, 3, 4, 5, 6].map((index) => (
				<Reveal as='rect'
					key={`jaw-tooth-${index}`}
					x={158 + index * 24}
					y={450}
					width="16"
					height={index % 2 === 0 ? 42 : 36}
					fill={INK.white}
					stroke={INK.field}
					strokeWidth="1.2"
					delay={520 + index * 35} />
			))}
			<Stroke as='line'
				x1="146"
				y1="478"
				x2="332"
				y2="468"
				stroke={INK.field}
				strokeWidth="3"
				delay={760} />
		</>
	)
}
