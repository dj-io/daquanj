import { cn } from '@/ui/cn'
import { CardContent } from '@/ui/shadcn/card'
import { FigureCard } from '@/writing/figures/FigureCard/FigureCard'
import { FigureCardHeader } from '@/writing/figures/FigureCard/FigureCardHeader'
import { asNumber } from '@/writing/figures/spec/asNumber'
import { asString } from '@/writing/figures/spec/asString'
import { StatCell, type Stat } from '@/writing/figures/StatGridFigure/StatCell'

/** A row (or two) of headline numbers. */
export function StatGridFigure({ spec }: { spec: Record<string, unknown> }) {
	const title = asString(spec.title)
	const columns = asNumber(spec.columns) ?? 4
	const stats = Array.isArray(spec.stats) ? (spec.stats as Stat[]) : []

	return (
		<FigureCard>
			{title ? <FigureCardHeader title={title} variant='plain' /> : null}
			<CardContent
				className={cn(
					'grid gap-0 pb-2',
					columns >= 4 ? 'grid-cols-2 min-[40rem]:grid-cols-4' : 'grid-cols-2',
				)}
			>
				{stats.map((stat, index) => (
					<StatCell
						key={`${stat.label ?? index}-${stat.value ?? index}`}
						stat={stat}
						first={index === 0}
						last={index === stats.length - 1}
					/>
				))}
			</CardContent>
		</FigureCard>
	)
}
