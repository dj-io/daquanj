import { CHART_PALETTE } from '@/writing/figures/ChartFigure/chartPalette'
import type { ChartModel } from '@/writing/figures/ChartFigure/readChartSpec'

export function axisLabels({ x, y }: ChartModel) {
	const text = { fill: CHART_PALETTE.muted, fontSize: 12 }
	return {
		x: x.label
			? { value: x.label, position: 'insideBottom' as const, offset: -8, ...text }
			: undefined,
		y: y.label
			? { value: y.label, angle: -90, position: 'insideLeft' as const, ...text }
			: undefined,
	}
}
