/** A post's 'YYYY-MM-DD' date as midnight UTC, for feeds and sitemaps. */
export function toUtcDate(date: string) {
	return new Date(`${date}T00:00:00.000Z`)
}
