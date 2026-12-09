import { BLOG_AUTHORS, type BlogAuthorId } from '@/writing/authors/blogAuthors'
import { DEFAULT_AUTHOR_IDS } from '@/writing/authors/defaultAuthorIds'
import type { ArticleFrontmatter } from '@/writing/posts/model/ArticleFrontmatter'

/** Checks a post's front matter and fills in defaults. Throws if invalid. */
export function parseFrontmatter(
	data: Record<string, unknown>,
	slug: string,
): ArticleFrontmatter {
	const authors = readAuthors(data.authors).map(normalizeAuthorId)
	if (authors.length === 0) throw new Error(`Post "${slug}" is missing authors`)

	return {
		title: requireString(data.title, 'title', slug),
		description: requireString(data.description, 'description', slug),
		date: requireDate(data.date, slug),
		authors,
		tag: requireString(data.tag, 'tag', slug),
		slug:
			typeof data.slug === 'string' && data.slug.trim()
				? data.slug.trim()
				: slug,
		draft: Boolean(data.draft),
		doi: typeof data.doi === 'string' ? data.doi : '',
	}
}

function readAuthors(value: unknown): string[] {
	if (Array.isArray(value)) {
		return value.filter(
			(author): author is string =>
				typeof author === 'string' && author.trim() !== '',
		)
	}
	if (typeof value === 'string') return [value]
	return DEFAULT_AUTHOR_IDS
}

// An author may be written by id or by name; both resolve to the id.
function normalizeAuthorId(value: string) {
	const trimmed = value.trim()
	if (trimmed in BLOG_AUTHORS) return trimmed as BlogAuthorId

	const match = Object.values(BLOG_AUTHORS).find(
		(author) => author.id === trimmed || author.name === trimmed,
	)
	return match?.id ?? trimmed
}

function requireString(value: unknown, field: string, slug: string) {
	if (typeof value !== 'string' || !value.trim()) {
		throw new Error(`Post "${slug}" is missing ${field}`)
	}
	return value.trim()
}

function requireDate(value: unknown, slug: string) {
	const valid =
		typeof value === 'string' &&
		/^\d{4}-\d{2}-\d{2}$/.test(value) &&
		!Number.isNaN(Date.parse(`${value}T00:00:00.000Z`))
	if (!valid) throw new Error(`Post "${slug}" has an invalid date`)
	return value as string
}
