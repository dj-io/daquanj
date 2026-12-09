import type { ProjectDates } from '@/lib/types'

type Precision = 'day' | 'month'

type ParsedDate = {
	date: Date
	precision: Precision
}

type ResolvedSpan = {
	start: Date
	end: Date
	ongoing: boolean
	label: string
	duration: string
}

export type TimelineDomain = { start: Date; end: Date }

const DAY_MS = 24 * 60 * 60 * 1000
const MONTH_YEAR: Intl.DateTimeFormatOptions = {
	month: 'short',
	year: 'numeric',
}
const MONTH_DAY: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }

export function resolveSpan(
	dates: ProjectDates,
	now = new Date(),
): ResolvedSpan {
	const start = parse(dates.start)
	const end = dates.end ? parse(dates.end) : undefined
	const endDate = end ? endOf(end) : now

	return {
		start: start.date,
		end: endDate,
		ongoing: !end,
		label: formatRange(start, end),
		duration: formatDuration(start.date, endDate),
	}
}

// The core timeline every card plots against: earliest start month to today.
export function timelineDomain(
	all: ProjectDates[],
	now = new Date(),
): TimelineDomain {
	const earliest = all.reduce(
		(min, d) => Math.min(min, parse(d.start).date.getTime()),
		now.getTime(),
	)
	return { start: new Date(earliest), end: now }
}

// Accepts 'YYYY-MM' or 'YYYY-MM-DD'. Parsed as local dates to avoid UTC shifts.
function parse(value: string): ParsedDate {
	const [y, m, d] = value.split('-').map(Number)
	return {
		date: new Date(y, m - 1, d ?? 1),
		precision: d ? 'day' : 'month',
	}
}

// The last moment covered by a date: end of the day, or end of the month.
function endOf({ date, precision }: ParsedDate): Date {
	const y = date.getFullYear()
	const m = date.getMonth()
	return precision === 'day'
		? new Date(y, m, date.getDate() + 1)
		: new Date(y, m + 1, 1)
}

function formatRange(start: ParsedDate, end?: ParsedDate): string {
	// Ongoing: just the start. The bar renders the emphasized "– Present".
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
	const rem = months % 12
	return rem ? `${years} yr ${rem} mo` : `${years} yr`
}

function format(p: ParsedDate, opts: Intl.DateTimeFormatOptions): string {
	return p.date.toLocaleDateString('en-US', opts)
}
