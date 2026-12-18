'use client'

import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'
import { ChartContainer } from '@/ui/shadcn/chart'
import { BarPlot } from '@/writing/figures/ChartFigure/BarPlot'
import { ChartAxisHint } from '@/writing/figures/ChartFigure/ChartAxisHint'
import { LinePlot } from '@/writing/figures/ChartFigure/LinePlot'
import { readChartSpec } from '@/writing/figures/ChartFigure/readChartSpec'

export function ChartFigure({ spec }: { spec: Record<string, unknown> }) {
	const model = readChartSpec(spec)
	const { axisHints, height } = model

	return (
		<Box className='space-y-3'>
			{model.title ? (
				<Text as='h3' size='base' tone='default'>
					{model.title}
				</Text>
			) : null}
			<Box className='relative' style={{ height }}>
				{axisHints.y ? (
					<ChartAxisHint corner='topLeft'>
						{axisHints.y === 'better' ? '↑ better' : axisHints.y}
					</ChartAxisHint>
				) : null}
				{axisHints.x ? (
					<ChartAxisHint corner='bottomRight'>
						{axisHints.x === 'slower' ? 'slower →' : `${axisHints.x} →`}
					</ChartAxisHint>
				) : null}
				<ChartContainer
					config={model.config}
					className='aspect-auto h-full w-full'
					initialDimension={{ width: 640, height }}
				>
					{model.type === 'bar' ? (
						<BarPlot model={model} />
					) : (
						<LinePlot model={model} />
					)}
				</ChartContainer>
			</Box>
		</Box>
	)
}
