'use client'

import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** Broad swipes of paint, laid down first and painted over again. */
export function ImpastoSwipes() {
	const { impasto } = usePaintKit()
	return (
		<>
		<g filter={`url(#${impasto})`}>
			<path
				d="M 86 48 C 118 210, 64 430, 132 730"
				stroke={INK.brown}
				strokeWidth="62"
				opacity="0.72" />
			<path
				d="M 240 90 C 300 240, 210 470, 280 700"
				stroke={INK.ochre}
				strokeWidth="28"
				opacity="0.38" />
			<path
				d="M 420 40 C 500 180, 560 390, 490 720"
				stroke={INK.blueDeep}
				strokeWidth="70"
				opacity="0.42" />
			<path
				d="M 40 560 C 220 520, 480 590, 760 540"
				stroke={INK.brown}
				strokeWidth="36"
				opacity="0.5" />
			<path
				d="M 500 80 C 620 220, 700 360, 760 520"
				stroke={INK.blue}
				strokeWidth="22"
				opacity="0.28" />
		</g>
		</>
	)
}
