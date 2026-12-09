'use client'

import type { SVGProps } from 'react'
import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'

type AnimatedShape = 'g' | 'path' | 'circle' | 'ellipse'

/** The looping effects in globals.css, as `paint-<effect>` classes. */
type PaintEffect = 'float' | 'drift' | 'pulse' | 'flicker' | 'glow' | 'drip' | 'jitter'

type AnimatedProps<T extends AnimatedShape> = {
	as?: T
	effect: PaintEffect
} & SVGProps<SVGElementTagNameMap[T]>

/** An element that loops an effect once painted, unless motion is off. */
export function Animated<T extends AnimatedShape = 'g'>({
	as,
	effect,
	...props
}: AnimatedProps<T>) {
	const { animate } = usePaintKit()
	const Shape = (as ?? 'g') as 'g'
	return (
		<Shape
			className={animate ? `paint-${effect}` : undefined}
			{...(props as SVGProps<SVGGElement>)}
		/>
	)
}
