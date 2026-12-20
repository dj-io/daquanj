import { FIGURE_INK } from '@/ui/figure/figureInk'

type GroundProps = { y: number; from: number; to: number }

export function Ground({ y, from, to }: GroundProps) {
	const { color, opacity } = FIGURE_INK.line
	return (
		<line
			x1={from}
			x2={to}
			y1={y}
			y2={y}
			stroke={color}
			strokeOpacity={opacity}
		/>
	)
}
