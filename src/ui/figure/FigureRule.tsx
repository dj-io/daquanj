import { figureStroke } from '@/ui/figure/figureStroke'

type FigureRuleProps = { y: number; from: number; to: number; dashed?: boolean }

const DASHES = '4 4'

export function FigureRule({ y, from, to, dashed = false }: FigureRuleProps) {
	return (
		<line
			x1={from}
			x2={to}
			y1={y}
			y2={y}
			{...figureStroke('line')}
			strokeDasharray={dashed ? DASHES : undefined}
		/>
	)
}
