import { getAuthor } from '@/writing/authors/getAuthor'
import type { ArticleFrontmatter } from '@/writing/posts/model/ArticleFrontmatter'

/** A post as served at /writing/<slug>/index.md, front matter first. */
export function buildArticleMarkdown(
	frontmatter: ArticleFrontmatter,
	body: string,
	canonicalUrl: string,
) {
	const authorNames = frontmatter.authors
		.map((id) => getAuthor(id).name)
		.join(', ')
	const field = (name: string, value: string) =>
		`${name}: ${JSON.stringify(value)}`

	return [
		'---',
		field('title', frontmatter.title),
		field('description', frontmatter.description),
		field('date', frontmatter.date),
		field('authors', authorNames),
		field('tag', frontmatter.tag),
		field('slug', frontmatter.slug),
		field('canonical', canonicalUrl),
		'---',
		'',
		body.trim(),
		'',
	].join('\n')
}
