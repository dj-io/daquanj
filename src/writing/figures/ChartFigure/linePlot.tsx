import {
	CartesianGrid,
	ComposedChart,
	Line,
	Scatter,
	XAxis,
	YAxis,
} from 'recharts'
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
 * A line or scatter chart, with any overlay lines. A function, not a
 * component, for the same reason as `barPlot`.
 */
export function linePlot(model: ChartModel) {
	const labels = axisLabels(model)

	return (
		<ComposedChart data={model.rows} margin={{ top: 16, right: 8, left: 4, bottom: 24 }}>
			<CartesianGrid stroke={CHART_PALETTE.grid} strokeDasharray='3 6' />
			<XAxis
				dataKey={model.xField}
				type={model.numericX ? 'number' : 'category'}
				stroke={CHART_PALETTE.muted}
				tick={TICK}
				domain={model.numericX ? (model.x.domain ?? ['auto', 'auto']) : undefined}
				ticks={model.x.ticks}
				label={labels.x}
			/>
			<YAxis
				stroke={CHART_PALETTE.muted}
				tick={TICK}
				domain={model.y.domain ?? ['auto', 'auto']}
				ticks={model.y.ticks}
				label={labels.y}
			/>
			<ChartTooltip content={<ChartTooltipContent />} />
			{model.showLegend ? <ChartLegend content={<ChartLegendContent />} /> : null}
			{model.seriesNames.map((name, index) =>
				model.type === 'scatter'
					? scatterSeries(model, name, index)
					: lineSeries(model, name, index),
			)}
			{model.overlays.map((overlay, index) =>
				overlay.type === 'line' && overlay.points?.length ? (
					<Line
						key={overlay.label ?? index}
						type='monotone'
						data={overlay.points}
						dataKey='y'
						name={overlay.label}
						stroke={overlay.color ?? 'var(--chart-1)'}
						strokeDasharray={overlay.dashed ? '5 6' : undefined}
						dot={false}
						legendType='line'
					/>
				) : null,
			)}
		</ComposedChart>
	)
}

function scatterSeries(model: ChartModel, name: string, index: number) {
	const { data, seriesField, xField, yField } = model
	const rows = seriesField
		? data.filter((row) => String(row[seriesField]) === name)
		: data
	return (
		<Scatter
			key={name}
			name={name}
			data={rows.map((row) => ({
				[xField]: toNumber(row[xField]),
				[yField]: toNumber(row[yField]),
			}))}
			fill={model.colors[index]}
		/>
	)
}

function lineSeries(model: ChartModel, name: string, index: number) {
	const color = model.colors[index]
	return (
		<Line
			key={name}
			type='monotone'
			dataKey={model.seriesField ? name : model.yField}
			name={name}
			stroke={color}
			dot={{ r: 3, fill: color }}
			strokeWidth={index === 0 ? 2.25 : 1.75}
			connectNulls
		/>
	)
}

function toNumber(value: unknown) {
	return typeof value === 'number' ? value : Number(value)
}
