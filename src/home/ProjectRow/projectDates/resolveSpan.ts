import type { ProjectDates } from '@/home/ProjectRow/projectDates/ProjectDates'
import {
	parseProjectDate,
	type ParsedDate,
} from '@/home/ProjectRow/projectDates/parseProjectDate'

/** A project's dates as instants, with the words its card shows. */
export type ResolvedSpan = {
	start: Date
	end: Date
	ongoing: boolean
	/** 'Jun 1 – 2, 2025', 'Aug 2021 – Nov 2024', or just the start if ongoing. */
	label: string
	/** '2 days', '8 mo', '3 yr 3 mo'. */
	duration: string
}

const DAY_MS = 24 * 60 * 60 * 1000
const MONTH_YEAR: Intl.DateTimeFormatOptions = {
	month: 'short',
	year: 'numeric',
}
const MONTH_DAY: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }

/** Resolves a project's dates; an ongoing one runs until `now`. */
export function resolveSpan(
	dates: ProjectDates,
	now = new Date(),
): ResolvedSpan {
	const start = parseProjectDate(dates.start)
	const end = dates.end ? parseProjectDate(dates.end) : undefined
	const endDate = end ? endOf(end) : now

	return {
		start: start.date,
		end: endDate,
		ongoing: !end,
		label: formatRange(start, end),
		duration: formatDuration(start.date, endDate),
	}
}

// The last moment a date covers: the end of its day, or of its month.
function endOf({ date, precision }: ParsedDate): Date {
	const year = date.getFullYear()
	const month = date.getMonth()
	return precision === 'day'
		? new Date(year, month, date.getDate() + 1)
		: new Date(year, month + 1, 1)
}

function formatRange(start: ParsedDate, end?: ParsedDate): string {
	// Ongoing: just the start. The timeline adds the emphasized "– Present".
	if (!end) return format(start, MONTH_YEAR)

	if (start.precision === 'day' && end.precision === 'day') {
		const year = end.date.getFullYear()
		const from = format(start, MONTH_DAY)
		const sameYear = start.date.getFullYear() === year
		const sameMonth =
			sameYear && start.date.getMonth() === end.date.getMonth()

		if (sameMonth) return `${from} – ${end.date.getDate()}, ${year}`
		if (sameYear) return `${from} – ${format(end, MONTH_DAY)}, ${year}`
	}

	return `${format(start, MONTH_YEAR)} – ${format(end, MONTH_YEAR)}`
}

function formatDuration(start: Date, end: Date): string {
	const days = Math.round((end.getTime() - start.getTime()) / DAY_MS)
	if (days < 31) return days === 1 ? '1 day' : `${days} days`

	const months =
		(end.getFullYear() - start.getFullYear()) * 12 +
		(end.getMonth() - start.getMonth())
	if (months < 12) return `${months} mo`

	const years = Math.floor(months / 12)
	const remainder = months % 12
	return remainder ? `${years} yr ${remainder} mo` : `${years} yr`
}

function format(parsed: ParsedDate, options: Intl.DateTimeFormatOptions) {
	return parsed.date.toLocaleDateString('en-US', options)
}
