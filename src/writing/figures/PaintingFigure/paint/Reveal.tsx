'use client'

import type { SVGProps } from 'react'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

type RevealShape = 'path' | 'rect' | 'text'

type RevealProps<T extends RevealShape> = {
	as?: T
	delayMs?: number
} & SVGProps<SVGElementTagNameMap[T]>

export function Reveal<T extends RevealShape = 'path'>({
	as,
	delayMs,
	...props
}: RevealProps<T>) {
	const { reveal, wait } = usePaintKit()
	const Shape = (as ?? 'path') as 'path'
	return (
		<Shape
			className={reveal}
			style={delayMs === undefined ? undefined : wait(delayMs)}
			{...(props as SVGProps<SVGPathElement>)}
		/>
	)
}
