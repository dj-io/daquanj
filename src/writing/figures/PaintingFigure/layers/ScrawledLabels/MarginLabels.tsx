'use client'

import { Scrawl } from '@/writing/figures/PaintingFigure/paint/Scrawl'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** Notes in the margins: a side view of the head, PEZ, a second II, and KINGS. */
export function MarginLabels() {
	return (
		<>
			<Scrawl x={556} y={252} color={INK.yellow} size={15} tilt={-7} delay={180}>
				SIDE VIEW OF HEAD
			</Scrawl>
			<Scrawl x={604} y={478} color={INK.magenta} size={26} delay={220}>
				PEZ
			</Scrawl>
			<Scrawl x={640} y={176} color={INK.red} size={28} tilt={8} delay={160}>
				II
			</Scrawl>
			<Scrawl x={430} y={710} color={INK.chalk} size={18} tilt={-3} delay={260} opacity="0.75">
				KINGS
			</Scrawl>
		</>
	)
}
