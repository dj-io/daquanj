import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
} from '@/ui/shadcn/chart'
import { axisLabels } from '@/writing/figures/ChartFigure/axisLabels'
import { CHART_PALETTE } from '@/writing/figures/ChartFigure/chartPalette'
import type { ChartModel } from '@/writing/figures/ChartFigure/readChartSpec'

const TICK = { fill: CHART_PALETTE.muted, fontSize: 12 }

/**
 * A bar chart. A function, not a component: recharts reads its children by
 * element type, and its container sizes the chart it's handed directly.
 */
export function barPlot(model: ChartModel) {
	const labels = axisLabels(model)

	return (
		<BarChart data={model.rows} margin={{ top: 16, right: 8, left: 4, bottom: 24 }}>
			<CartesianGrid stroke={CHART_PALETTE.grid} strokeDasharray='3 6' vertical={false} />
			<XAxis dataKey={model.xField} stroke={CHART_PALETTE.muted} tick={TICK} label={labels.x} />
			<YAxis
				stroke={CHART_PALETTE.muted}
				tick={TICK}
				domain={model.y.domain}
				ticks={model.y.ticks}
				label={labels.y}
			/>
			<ChartTooltip content={<ChartTooltipContent />} />
			{model.showLegend ? <ChartLegend content={<ChartLegendContent />} /> : null}
			{model.seriesNames.map((name, index) => (
				<Bar
					key={name}
					dataKey={model.seriesField ? name : model.yField}
					name={name}
					fill={model.colors[index]}
					radius={[3, 3, 0, 0]}
					maxBarSize={48}
				/>
			))}
		</BarChart>
	)
}
