import type { ChartConfig } from '@/ui/shadcn/chart'
import { asString } from '@/writing/figures/spec/asString'
import { CHART_PALETTE } from '@/writing/figures/ChartFigure/chartPalette'

type EncodingAxis = {
	field?: string
	label?: string
	domain?: number[]
	ticks?: number[]
}

type Overlay = {
	type?: string
	label?: string
	color?: string
	dashed?: boolean
	points?: { x: number; y: number }[]
}

/** A chart spec, read and with its series laid out for recharts. */
export type ChartModel = ReturnType<typeof readChartSpec>

/** Reads a chart figure's spec into what its plot draws. */
export function readChartSpec(spec: Record<string, unknown>) {
	const data = Array.isArray(spec.data)
		? (spec.data as Record<string, unknown>[])
		: []
	const encoding = (spec.encoding ?? {}) as {
		x?: unknown
		y?: unknown
		series?: { field?: string }
	}
	const style = (spec.style ?? {}) as {
		seriesColors?: Record<string, string>
		showLegend?: boolean
	}
	const x = readAxis(encoding.x)
	const y = readAxis(encoding.y)
	const xField = x.field ?? 'x'
	const yField = y.field ?? 'y'
	const seriesField = encoding.series?.field
	const { rows, seriesNames } = pivotSeries(data, xField, yField, seriesField)
	const colors = seriesNames.map(
		(name, index) =>
			style.seriesColors?.[name] ??
			CHART_PALETTE.series[index % CHART_PALETTE.series.length],
	)

	return {
		type: asString(spec.type) ?? 'multi-line',
		title: asString(spec.title),
		height: typeof spec.height === 'number' ? spec.height : 340,
		axisHints: (spec.axisHints ?? {}) as { x?: string; y?: string },
		overlays: Array.isArray(spec.overlays) ? (spec.overlays as Overlay[]) : [],
		data,
		rows,
		x,
		y,
		xField,
		yField,
		seriesField,
		seriesNames,
		colors,
		numericX: rows.length > 0 && rows.every((row) => isNumeric(row[xField])),
		showLegend: style.showLegend ?? seriesNames.length > 1,
		config: Object.fromEntries(
			seriesNames.map((name, index) => [
				name,
				{ label: name, color: colors[index] },
			]),
		) satisfies ChartConfig,
	}
}

function readAxis(value: unknown): EncodingAxis {
	if (!value || typeof value !== 'object') return {}
	return value as EncodingAxis
}

function isNumeric(value: unknown) {
	return (
		typeof value === 'number' ||
		(typeof value === 'string' &&
			value.trim() !== '' &&
			Number.isFinite(Number(value)))
	)
}

/**
 * Long rows (one per x and series) into wide rows (one per x, a column per
 * series). Without a series field the rows are already wide.
 */
function pivotSeries(
	data: Record<string, unknown>[],
	xField: string,
	yField: string,
	seriesField?: string,
) {
	if (!seriesField) return { rows: data, seriesNames: [yField] }

	const seriesNames = [
		...new Set(data.map((row) => String(row[seriesField] ?? ''))),
	]
	const rowsByX = new Map<string, Record<string, unknown>>()
	for (const row of data) {
		const x = row[xField]
		const current = rowsByX.get(String(x)) ?? { [xField]: x }
		current[String(row[seriesField])] = row[yField]
		rowsByX.set(String(x), current)
	}

	return { rows: [...rowsByX.values()], seriesNames }
}
