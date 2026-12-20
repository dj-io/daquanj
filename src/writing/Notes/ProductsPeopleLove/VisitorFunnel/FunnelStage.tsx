import { FigureBracket } from '@/ui/figure/FigureBracket'
import { FigureLabel } from '@/ui/figure/FigureLabel'

type FunnelStageProps = {
	start: number
	width: number
	pillar: string
	count: number
	reached: string
	lost?: { count: number; label: string }
}

const NAME_Y = 14
const BRACKET_Y = 30
const BRACKET_INSET = 6
const COUNT_Y = 206
const LOSS_Y = 236

export function FunnelStage({
	start,
	width,
	pillar,
	count,
	reached,
	lost,
}: FunnelStageProps) {
	const center = start + width / 2
	return (
		<g>
			<FigureLabel x={center} y={NAME_Y} caps>
				{pillar}
			</FigureLabel>
			<FigureBracket
				from={start + BRACKET_INSET}
				to={start + width - BRACKET_INSET}
				y={BRACKET_Y}
				opens='down'
			/>
			<FigureLabel x={center} y={COUNT_Y} ink='ink' caps>
				{count} {reached}
			</FigureLabel>
			{lost && (
				<FigureLabel x={start} y={LOSS_Y} ink='orange' caps>
					{lost.count} {lost.label}
				</FigureLabel>
			)}
		</g>
	)
}
