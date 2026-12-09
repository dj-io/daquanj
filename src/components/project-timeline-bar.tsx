import { cn } from '@/lib/utils'
import { resolveSpan, type TimelineDomain } from '@/lib/project-dates'
import type { ProjectDates } from '@/lib/types'

interface ProjectTimelineBarProps {
	dates: ProjectDates
	domain: TimelineDomain
	className?: string
}

// Spans narrower than this (% of the track) render as a dot, not a bar.
const MIN_BAR_PCT = 2
// Shared bases: track lines/ticks, and the span bar/dot.
const LINE = 'absolute top-1/2 -translate-y-1/2 bg-border'
const MARK = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-foreground'

export function ProjectTimelineBar({
	dates,
	domain,
	className,
}: ProjectTimelineBarProps) {
	const span = resolveSpan(dates, domain.end)

	const origin = domain.start.getTime()
	const total = domain.end.getTime() - origin
	const pct = (d: Date) =>
		Math.min(100, Math.max(0, ((d.getTime() - origin) / total) * 100))

	const left = pct(span.start)
	const right = pct(span.end)
	const mid = (left + right) / 2
	// Ongoing spans always draw as a bar so they connect to the live edge.
	const isDot = !span.ongoing && right - left < MIN_BAR_PCT
	const barLeft = span.ongoing ? Math.min(left, 100 - MIN_BAR_PCT) : left

	// Hang the label off whichever end of the span leaves it the most room.
	const labelStyle =
		mid < 50
			? { left: `${isDot ? mid : left}%` }
			: { right: `${100 - (isDot ? mid : right)}%` }

	const years: number[] = []
	const lastYear = domain.end.getFullYear()
	for (let y = domain.start.getFullYear() + 1; y <= lastYear; y++) {
		years.push(y)
	}

	return (
		<div className={cn('space-y-1.5', className)}>
			<div className='relative h-1.5'>
				{/* Track */}
				<div className={cn(LINE, 'inset-x-0 h-px')} />

				{/* Year ticks */}
				{years.map((year) => (
					<div
						key={year}
						className={cn(LINE, 'h-1.5 w-px')}
						style={{ left: `${pct(new Date(year, 0, 1))}%` }}
					/>
				))}

				{/* Span */}
				{isDot ? (
					<div
						className={cn(MARK, 'size-1.5 -translate-x-1/2')}
						style={{ left: `${mid}%` }}
					/>
				) : (
					<div
						className={cn(MARK, 'h-1')}
						style={{
							left: `${barLeft}%`,
							right: `${100 - right}%`,
						}}
					/>
				)}

				{/* Live edge for ongoing work */}
				{span.ongoing && (
					<span
						className={cn(
							'absolute right-0 top-1/2 flex size-1.5',
							'-translate-y-1/2 translate-x-1/2',
						)}
					>
						<span
							className={cn(
								'absolute inline-flex size-full animate-ping',
								'rounded-full bg-foreground opacity-60',
							)}
						/>
						<span
							className={cn(
								'relative inline-flex size-1.5',
								'rounded-full bg-foreground',
							)}
						/>
					</span>
				)}
			</div>

			{/* This card's own dates, pinned to its span */}
			<p className='relative h-4 text-[11px] text-muted-foreground'>
				<span
					className='absolute top-0 whitespace-nowrap'
					style={labelStyle}
				>
					{span.label}
					{span.ongoing && (
						<>
							{' – '}
							<span className='font-medium text-foreground'>
								Present
							</span>
						</>
					)}
					<span className='px-1 opacity-50'>·</span>
					<span className='font-mono tabular-nums'>
						{span.duration}
					</span>
				</span>
			</p>
		</div>
	)
}
