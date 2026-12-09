'use client'

import type { ReactNode, SVGProps } from 'react'
import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'

type ScrawlProps = {
	x: number
	y: number
	color: string
	/** Font size, in SVG units. */
	size: number
	/** Degrees the word leans, turning about where it's written. */
	tilt?: number
	delay?: number
	children: ReactNode
} & Omit<SVGProps<SVGTextElement>, 'x' | 'y' | 'fill' | 'fontSize'>

/** A word scrawled onto the painting in marker, fading in on its cue. */
export function Scrawl({ x, y, color, size, tilt, delay, children, ...props }: ScrawlProps) {
	return (
		<Reveal
			as='text'
			x={x}
			y={y}
			fill={color}
			fontSize={size}
			transform={tilt === undefined ? undefined : `rotate(${tilt} ${x} ${y})`}
			delay={delay}
			{...props}
		>
			{children}
		</Reveal>
	)
}
