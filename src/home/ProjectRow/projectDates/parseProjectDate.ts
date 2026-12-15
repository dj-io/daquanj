/** A project date and how precise it was written. */
export type ParsedDate = {
	date: Date
	precision: 'day' | 'month'
}

/**
 * Reads 'YYYY-MM' or 'YYYY-MM-DD' as a local date, avoiding the UTC shift
 * `new Date(string)` would apply.
 */
export function parseProjectDate(value: string): ParsedDate {
	const [year, month, day] = value.split('-').map(Number)
	return {
		date: new Date(year, month - 1, day ?? 1),
		precision: day ? 'day' : 'month',
	}
}
