import { figureFill } from '@/ui/figure/figureFill'
import { FigureLabel } from '@/ui/figure/FigureLabel'
import { figureStroke } from '@/ui/figure/figureStroke'

export type StopState = 'visited' | 'current' | 'ahead'

type EmailStopProps = { label: string; x: number; y: number; state: StopState }

const SIZE = { width: 100, height: 30 }
const LOOKS = {
	visited: { fill: 'paper', stroke: 'line', text: 'ink' },
	current: { fill: 'solid', stroke: 'solid', text: 'paper' },
	ahead: { fill: 'paper', stroke: 'faint', text: 'muted' },
} as const

export function EmailStop({ label, x, y, state }: EmailStopProps) {
	const look = LOOKS[state]
	return (
		<g>
			<rect
				x={x - SIZE.width / 2}
				y={y - SIZE.height / 2}
				width={SIZE.width}
				height={SIZE.height}
				{...figureFill(look.fill)}
				{...figureStroke(look.stroke)}
			/>
			<FigureLabel x={x} y={y} ink={look.text} caps>
				{label}
			</FigureLabel>
		</g>
	)
}
