'use client'

import type { SVGProps } from 'react'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

type StrokeShape = 'path' | 'line' | 'ellipse' | 'circle' | 'rect'

type StrokeProps<T extends StrokeShape> = {
	as?: T
	delayMs?: number
} & SVGProps<SVGElementTagNameMap[T]>

export function Stroke<T extends StrokeShape = 'path'>({
	as,
	delayMs,
	...props
}: StrokeProps<T>) {
	const { draw, wait } = usePaintKit()
	const Shape = (as ?? 'path') as 'path'
	return (
		<Shape
			className={draw}
			pathLength={1}
			style={delayMs === undefined ? undefined : wait(delayMs)}
			{...(props as SVGProps<SVGPathElement>)}
		/>
	)
}
