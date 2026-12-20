import { figureStroke } from '@/ui/figure/figureStroke'

type FigureBracketProps = {
	from: number
	to: number
	y: number
	opens: 'up' | 'down'
}

const TICK = 5

export function FigureBracket({ from, to, y, opens }: FigureBracketProps) {
	const tick = opens === 'up' ? -TICK : TICK
	return (
		<path
			d={`M ${from} ${y + tick} V ${y} H ${to} V ${y + tick}`}
			fill='none'
			{...figureStroke('line')}
		/>
	)
}
