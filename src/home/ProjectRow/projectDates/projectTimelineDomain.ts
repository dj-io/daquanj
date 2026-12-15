import type { ProjectDates } from '@/home/ProjectRow/projectDates/ProjectDates'
import type { TimelineDomain } from '@/home/ProjectRow/projectDates/TimelineDomain'
import { parseProjectDate } from '@/home/ProjectRow/projectDates/parseProjectDate'

/** The shared timeline: from the earliest project's start month to today. */
export function projectTimelineDomain(
	all: ProjectDates[],
	now = new Date(),
): TimelineDomain {
	const earliest = all.reduce(
		(min, dates) =>
			Math.min(min, parseProjectDate(dates.start).date.getTime()),
		now.getTime(),
	)
	return { start: new Date(earliest), end: now }
}
