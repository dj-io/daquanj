import { FigureCard } from '@/ui/FigureCard/FigureCard'
import { FigureCardHeader } from '@/ui/FigureCard/FigureCardHeader'
import { StatGrid } from '@/ui/StatGrid/StatGrid'
import { StatGridCell } from '@/ui/StatGrid/StatGridCell'
import { asNumber } from '@/writing/figures/spec/asNumber'
import { asString } from '@/writing/figures/spec/asString'

/** One number in a stat grid. */
type Stat = {
	label?: string
	value?: string
	delta?: string
	trend?: string
}

/** A row (or two) of headline numbers. */
export function StatGridFigure({ spec }: { spec: Record<string, unknown> }) {
	const title = asString(spec.title)
	const columns = asNumber(spec.columns) ?? 4
	const stats = Array.isArray(spec.stats) ? (spec.stats as Stat[]) : []

	return (
		<FigureCard>
			{title ? <FigureCardHeader title={title} variant='plain' /> : null}
			<StatGrid columns={columns >= 4 ? 4 : 2}>
				{stats.map((stat, index) => (
					<StatGridCell
						key={`${stat.label ?? index}-${stat.value ?? index}`}
						label={stat.label}
						value={stat.value}
						delta={stat.delta}
						first={index === 0}
						last={index === stats.length - 1}
					/>
				))}
			</StatGrid>
		</FigureCard>
	)
}
