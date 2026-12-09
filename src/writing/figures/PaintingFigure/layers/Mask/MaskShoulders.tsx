'use client'

import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'
import { INK } from '@/writing/figures/PaintingFigure/ink'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

/** The wash of the shoulders under the mask. */
export function MaskShoulders() {
	const { impasto } = usePaintKit()
	return (
		<Reveal
			d="M 70 500 C 180 470, 320 510, 400 490"
			stroke={INK.brown}
			strokeWidth="22"
			opacity="0.32"
			filter={`url(#${impasto})`}
			delay={700} />
	)
}
