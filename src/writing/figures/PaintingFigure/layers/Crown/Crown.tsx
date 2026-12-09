'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'
import { CrownBand } from '@/writing/figures/PaintingFigure/layers/Crown/CrownBand'
import { CrownBody } from '@/writing/figures/PaintingFigure/layers/Crown/CrownBody'
import { CrownHalo } from '@/writing/figures/PaintingFigure/layers/Crown/CrownHalo'
import { CrownHighlights } from '@/writing/figures/PaintingFigure/layers/Crown/CrownHighlights'
import { CrownJewel } from '@/writing/figures/PaintingFigure/layers/Crown/CrownJewel'
import { CrownPoints } from '@/writing/figures/PaintingFigure/layers/Crown/CrownPoints'

/** The crown: three points in cyan and gold, the painting's sovereign mark. */
export function Crown() {
	const { glow } = usePaintKit()
	return (
		<>
		<Animated effect='float'  filter={`url(#${glow})`}>
			<CrownHalo />
			<CrownBody />
			<CrownPoints />
			<CrownBand />
			<CrownHighlights />
			<CrownJewel />
		</Animated>
		</>
	)
}
