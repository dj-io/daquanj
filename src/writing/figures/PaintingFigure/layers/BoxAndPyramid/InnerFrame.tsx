'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

export function InnerFrame() {
	return (
		<Stroke as='rect'
			x="596"
			y="148"
			width="92"
			height="58"
			stroke={INK.yellow}
			strokeWidth="2"
			transform="rotate(-7 642 177)"
			delayMs={480} />
	)
}
