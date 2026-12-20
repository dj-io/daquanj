import type { ReactNode } from 'react'
import { figureFill } from '@/ui/figure/figureFill'
import type { FigureInk } from '@/ui/figure/figureInk'
import { Text } from '@/ui/primitives/Text'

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
	return (
		<Text
			as='text'
			x={x}
			y={y}
			textAnchor={anchor}
			dominantBaseline='middle'
			{...figureFill(ink)}
			caps={caps}
			spaced={caps}
		>
			{children}
		</Text>
	)
}
