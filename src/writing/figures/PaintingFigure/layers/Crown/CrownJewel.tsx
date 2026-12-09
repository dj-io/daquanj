'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The ringed jewel below the crown, pulsing. */
export function CrownJewel() {
	return (
		<>
			<Stroke as='circle'
				cx="448"
				cy="214"
				r="28"
				stroke={INK.cyan}
				strokeWidth="2.4"
				delay={460} />
			<Animated as='circle' effect='pulse'
				cx="448"
				cy="214"
				r="6"
				fill={INK.cyanHot} />
		</>
	)
}
