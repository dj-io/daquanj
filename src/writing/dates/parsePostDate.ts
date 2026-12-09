/** A post's 'YYYY-MM-DD' date as a local date. */
export function parsePostDate(date: string) {
	const [year, month, day] = date.split('-').map(Number)
	return new Date(year, month - 1, day)
}
