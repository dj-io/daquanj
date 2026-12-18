export function toUtcDate(date: string) {
	return new Date(`${date}T00:00:00.000Z`)
}
