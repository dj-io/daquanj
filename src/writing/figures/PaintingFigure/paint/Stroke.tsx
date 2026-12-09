'use client'

import type { SVGProps } from 'react'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

type StrokeShape = 'path' | 'line' | 'ellipse' | 'circle' | 'rect'

type StrokeProps<T extends StrokeShape> = {
	as?: T
	/** When it starts painting on, in ms after the entrance begins. */
	delay?: number
} & SVGProps<SVGElementTagNameMap[T]>

/** A brush stroke that paints itself on during the entrance. */
export function Stroke<T extends StrokeShape = 'path'>({
	as,
	delay,
	...props
}: StrokeProps<T>) {
	const { draw, wait } = usePaintKit()
	const Shape = (as ?? 'path') as 'path'
	return (
		<Shape
			className={draw}
			pathLength={1}
			style={delay === undefined ? undefined : wait(delay)}
			{...(props as SVGProps<SVGPathElement>)}
		/>
	)
}
