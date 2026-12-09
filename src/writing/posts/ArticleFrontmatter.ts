/** A post's front matter, checked and filled in. */
export type ArticleFrontmatter = {
	title: string
	description: string
	date: string
	authors: string[]
	tag: string
	slug: string
	draft: boolean
	doi: string
}
