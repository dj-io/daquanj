'use client'

import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** A circled ©, scratched into the middle. */
export function CopyrightSeal() {
	return (
		<>
			<Stroke as='circle'
				cx="392"
				cy="248"
				r="13"
				stroke={INK.chalk}
				strokeWidth="1.6"
				delay={640} />
			<Reveal as='text' x="385" y="254" fill={INK.chalk} fontSize="16" delay={680}>
				©
			</Reveal>
		</>
	)
}
