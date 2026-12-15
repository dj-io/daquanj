import { Stack } from '@/ui/primitives/Stack'
import { TimelineBar } from '@/ui/Timeline/TimelineBar'
import { TimelineDot } from '@/ui/Timeline/TimelineDot'
import { TimelineLabel } from '@/ui/Timeline/TimelineLabel'
import { TimelineLiveEdge } from '@/ui/Timeline/TimelineLiveEdge'
import { TimelineTrack } from '@/ui/Timeline/TimelineTrack'
import { trackPercent } from '@/ui/Timeline/trackPercent'
import type { ProjectDates } from '@/home/ProjectRow/projectDates/ProjectDates'
import type { TimelineDomain } from '@/home/ProjectRow/projectDates/TimelineDomain'
import { resolveSpan } from '@/home/ProjectRow/projectDates/resolveSpan'
import { SpanLabel } from '@/home/ProjectRow/ProjectCard/SpanLabel'

// Spans narrower than this (% of the track) draw as a dot, not a bar.
const MIN_BAR_PERCENT = 2

type ProjectTimelineProps = {
	dates: ProjectDates
	domain: TimelineDomain
}

function yearTicks(domain: TimelineDomain) {
	const ticks: number[] = []
	const lastYear = domain.end.getFullYear()
	for (let year = domain.start.getFullYear() + 1; year <= lastYear; year++) {
		ticks.push(trackPercent(new Date(year, 0, 1), domain))
	}
	return ticks
}

/**
 * One project's span on the shared timeline, labelled with its own dates.
 * Ongoing work runs to the live edge at the right.
 */
export function ProjectTimeline({ dates, domain }: ProjectTimelineProps) {
	const span = resolveSpan(dates, domain.end)
	const left = trackPercent(span.start, domain)
	const right = trackPercent(span.end, domain)
	const mid = (left + right) / 2
	// Ongoing spans always draw as a bar so they reach the live edge.
	const isDot = !span.ongoing && right - left < MIN_BAR_PERCENT
	const barLeft = span.ongoing ? Math.min(left, 100 - MIN_BAR_PERCENT) : left

	return (
		<Stack gap='none' className='my-1 space-y-1.5'>

			<TimelineTrack ticks={yearTicks(domain)}>
				{isDot ? (
					<TimelineDot at={mid} />
				) : (
					<TimelineBar from={barLeft} to={right} />
				)}
				{span.ongoing && <TimelineLiveEdge />}
			</TimelineTrack>
			{/* Hang the label off whichever end leaves it the most room. */}
			<TimelineLabel
				left={mid < 50 ? (isDot ? mid : left) : undefined}
				right={mid < 50 ? undefined : 100 - (isDot ? mid : right)}
			>
				<SpanLabel span={span} />
			</TimelineLabel>
		</Stack>
	)
}
