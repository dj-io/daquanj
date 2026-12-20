import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { FIGURE_INK, type FigureInk } from '@/ui/figure/figureInk'

type FigureLabelProps = {
	x: number
	y: number
	children: ReactNode
	ink?: FigureInk
	anchor?: 'start' | 'middle' | 'end'
	caps?: boolean
}

export function FigureLabel({
	x,
	y,
	children,
	ink = 'muted',
	anchor = 'middle',
	caps = false,
}: FigureLabelProps) {
	const { color, opacity } = FIGURE_INK[ink]
	return (
		<text
			x={x}
			y={y}
			textAnchor={anchor}
			dominantBaseline='middle'
			fill={color}
			fillOpacity={opacity}
			className={cn(caps && 'uppercase tracking-[0.1em]')}
		>
			{children}
		</text>
	)
}
