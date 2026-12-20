import { FIGURE_INK } from '@/ui/figure/figureInk'

const TICK = 5

type FigureBracketProps = {
	from: number
	to: number
	y: number
	opens: 'up' | 'down'
}

export function FigureBracket({ from, to, y, opens }: FigureBracketProps) {
	const tick = opens === 'up' ? -TICK : TICK
	const { color, opacity } = FIGURE_INK.line
	return (
		<path
			d={`M ${from} ${y + tick} V ${y} H ${to} V ${y + tick}`}
			fill='none'
			stroke={color}
			strokeOpacity={opacity}
		/>
	)
}
