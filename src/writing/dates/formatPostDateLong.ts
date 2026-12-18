import { parsePostDate } from '@/writing/dates/parsePostDate'

// e.g. 'June 1, 2025'.
export function formatPostDateLong(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
	}).format(parsePostDate(date))
}
