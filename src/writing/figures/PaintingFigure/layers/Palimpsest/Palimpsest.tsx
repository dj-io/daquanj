'use client'

import { CopyrightSeal } from '@/writing/figures/PaintingFigure/layers/Palimpsest/CopyrightSeal'
import { CrossingMarks } from '@/writing/figures/PaintingFigure/layers/Palimpsest/CrossingMarks'
import { Drips } from '@/writing/figures/PaintingFigure/layers/Palimpsest/Drips'

/** Crossing marks, arcs and copyrights: the palimpsest. */
export function Palimpsest() {
	return (
		<>
		<CrossingMarks />
		<Drips />
		<CopyrightSeal />
		</>
	)
}
