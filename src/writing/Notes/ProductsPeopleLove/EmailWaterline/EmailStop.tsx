import { FIGURE_INK } from '@/ui/figure/figureInk'
import { FigureLabel } from '@/ui/figure/FigureLabel'

export type StopState = 'visited' | 'current' | 'ahead'

const SIZE = { width: 100, height: 30 }
const LOOKS = {
	visited: { fill: 'paper', stroke: 'line', text: 'ink' },
	current: { fill: 'solid', stroke: 'solid', text: 'paper' },
	ahead: { fill: 'paper', stroke: 'faint', text: 'muted' },
} as const

type EmailStopProps = { label: string; x: number; y: number; state: StopState }

export function EmailStop({ label, x, y, state }: EmailStopProps) {
	const look = LOOKS[state]
	const fill = FIGURE_INK[look.fill]
	const stroke = FIGURE_INK[look.stroke]
	return (
		<g>
			<rect
				x={x - SIZE.width / 2}
				y={y - SIZE.height / 2}
				width={SIZE.width}
				height={SIZE.height}
				fill={fill.color}
				stroke={stroke.color}
				strokeOpacity={stroke.opacity}
			/>
			<FigureLabel x={x} y={y} ink={look.text} caps>
				{label}
			</FigureLabel>
		</g>
	)
}
