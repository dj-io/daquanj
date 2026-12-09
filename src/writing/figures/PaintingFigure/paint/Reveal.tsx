'use client'

import type { SVGProps } from 'react'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

type RevealShape = 'path' | 'rect' | 'text'

type RevealProps<T extends RevealShape> = {
	as?: T
	/** When it starts fading in, in ms after the entrance begins. */
	delay?: number
} & SVGProps<SVGElementTagNameMap[T]>

/** A shape or label that fades in during the entrance. */
export function Reveal<T extends RevealShape = 'path'>({
	as,
	delay,
	...props
}: RevealProps<T>) {
	const { reveal, wait } = usePaintKit()
	const Shape = (as ?? 'path') as 'path'
	return (
		<Shape
			className={reveal}
			style={delay === undefined ? undefined : wait(delay)}
			{...(props as SVGProps<SVGPathElement>)}
		/>
	)
}
