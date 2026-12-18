import { parsePostDate } from '@/writing/dates/parsePostDate'

export function formatPostDateLong(date: string) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
	}).format(parsePostDate(date))
}
