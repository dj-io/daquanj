'use client'

import { Animated } from '@/writing/figures/PaintingFigure/paint/Animated'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'
import { BodyLabels } from '@/writing/figures/PaintingFigure/layers/ScrawledLabels/BodyLabels'
import { MarginLabels } from '@/writing/figures/PaintingFigure/layers/ScrawledLabels/MarginLabels'
import { TitleLabels } from '@/writing/figures/PaintingFigure/layers/ScrawledLabels/TitleLabels'

/** Scrawled labels: cramped, rotated, struck through, repeated. */
export function ScrawledLabels() {
	const { stick } = usePaintKit()
	return (
		<Animated effect='jitter' filter={`url(#${stick})`}>
			<TitleLabels />
			<BodyLabels />
			<MarginLabels />
		</Animated>
	)
}
