import { parsePostDate } from '@/writing/dates/parsePostDate'

// e.g. 'Jun 1, 2025'.
export function formatPostDate(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	}).format(parsePostDate(date))
}
