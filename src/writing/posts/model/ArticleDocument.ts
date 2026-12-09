import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import type { BlogHeading } from '@/writing/headings/BlogHeading'
import type { ArticleFrontmatter } from '@/writing/posts/model/ArticleFrontmatter'

/** A post as served at /writing/<slug>/article.json. */
export type ArticleDocument = {
	slug: string
	frontmatter: ArticleFrontmatter
	canonicalUrl: string
	markdown: string
	headings: BlogHeading[]
	readingTimeMinutes: number
	wordCount: number
	figureIds: string[]
	figures: BlogFigures
}
