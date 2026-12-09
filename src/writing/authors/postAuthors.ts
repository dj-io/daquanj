import { DEFAULT_AUTHOR_IDS } from '@/writing/authors/defaultAuthorIds'
import { getAuthor } from '@/writing/authors/getAuthor'

/** A post's authors, or the default author if it names none. */
export function postAuthors(ids?: string[]) {
	return (ids?.length ? ids : DEFAULT_AUTHOR_IDS).map(getAuthor)
}
