'use client'

import { useContext } from 'react'
import { paintKitContext } from '@/writing/figures/PaintingFigure/paint/paintKitContext'

/** The enclosing painting's kit. Throws outside `PaintingFigure`. */
export function usePaintKit() {
	const kit = useContext(paintKitContext)
	if (!kit) throw new Error('Paint layers must be drawn inside PaintingFigure')
	return kit
}
