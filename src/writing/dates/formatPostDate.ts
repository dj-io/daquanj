import { parsePostDate } from '@/writing/dates/parsePostDate'

export function formatPostDate(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	}).format(parsePostDate(date))
}
