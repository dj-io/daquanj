import { FIGURE_INK } from '@/ui/figure/figureInk'
import { FigureLabel } from '@/ui/figure/FigureLabel'

const LABEL_GAP = 13

type WaterlineProps = {
	y: number
	width: number
	above: string
	below: string
}

export function Waterline({ y, width, above, below }: WaterlineProps) {
	const { color, opacity } = FIGURE_INK.line
	return (
		<g>
			<line
				x1={0}
				x2={width}
				y1={y}
				y2={y}
				stroke={color}
				strokeOpacity={opacity}
				strokeDasharray='4 4'
			/>
			<FigureLabel x={0} y={y - LABEL_GAP} anchor='start' caps>
				{above} ↑
			</FigureLabel>
			<FigureLabel x={0} y={y + LABEL_GAP} anchor='start' caps>
				{below} ↓
			</FigureLabel>
		</g>
	)
}
