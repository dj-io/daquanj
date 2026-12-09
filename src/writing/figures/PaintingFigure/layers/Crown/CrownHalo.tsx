'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The cyan glow behind the crown. */
export function CrownHalo() {
	return (
		<>
			<Animated effect='glow'>
				<Reveal
					d="M 322 172 L 360 58 L 400 170 L 448 42 L 494 170 L 542 64 L 572 172 L 318 176 Z"
					fill={INK.cyan}
					fillOpacity="0.28"
					stroke="none"
					delay={240} />
			</Animated>
		</>
	)
}
