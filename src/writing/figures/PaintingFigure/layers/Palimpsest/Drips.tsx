'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function Drips() {
	return (
		<>
			<Animated effect='drip'>
				<Stroke
					d="M 214 22 L 210 86"
					stroke={INK.yellow}
					strokeWidth="3.2"
					delayMs={300} />
				<Stroke
					d="M 612 30 L 618 102"
					stroke={INK.red}
					strokeWidth="4"
					delayMs={340} />
				<Stroke
					d="M 404 18 L 400 64"
					stroke={INK.chalk}
					strokeWidth="2.4"
					delayMs={280} />
			</Animated>
		</>
	)
}
