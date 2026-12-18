'use client'

import type { ReactNode, SVGProps } from 'react'
import { Reveal } from '@/writing/figures/PaintingFigure/paint/Reveal'

type ScrawlProps = {
	x: number
	y: number
	color: string
	size: number
	tiltDegrees?: number
	delayMs?: number
	children: ReactNode
} & Omit<SVGProps<SVGTextElement>, 'x' | 'y' | 'fill' | 'fontSize'>

export function Scrawl({
	x,
	y,
	color,
	size,
	tiltDegrees,
	delayMs,
	children,
	...props
}: ScrawlProps) {
	return (
		<Reveal
			as='text'
			x={x}
			y={y}
			fill={color}
			fontSize={size}
			transform={
				tiltDegrees === undefined
					? undefined
					: `rotate(${tiltDegrees} ${x} ${y})`
			}
			delayMs={delayMs}
			{...props}
		>
			{children}
		</Reveal>
	)
}
