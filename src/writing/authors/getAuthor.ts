import {
	BLOG_AUTHORS,
	type BlogAuthor,
	type BlogAuthorId,
} from '@/writing/authors/blogAuthors'

/** An author by id; an unknown id becomes an author named for itself. */
export function getAuthor(id: string): BlogAuthor {
	return (
		BLOG_AUTHORS[id as BlogAuthorId] ?? {
			id,
			name: id,
			initial: id.slice(0, 1).toUpperCase(),
		}
	)
}
