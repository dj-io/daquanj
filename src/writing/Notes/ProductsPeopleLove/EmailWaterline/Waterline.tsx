import { FigureLabel } from '@/ui/figure/FigureLabel'
import { FigureRule } from '@/ui/figure/FigureRule'

type WaterlineProps = {
	y: number
	width: number
	above: string
	below: string
}

const LABEL_GAP = 13

export function Waterline({ y, width, above, below }: WaterlineProps) {
	return (
		<g>
			<FigureRule y={y} from={0} to={width} dashed />
			<FigureLabel x={0} y={y - LABEL_GAP} anchor='start' caps>
				{above} ↑
			</FigureLabel>
			<FigureLabel x={0} y={y + LABEL_GAP} anchor='start' caps>
				{below} ↓
			</FigureLabel>
		</g>
	)
}
