import type { BlogFigures } from '@/writing/figures/FigureRecord'
import type { ArticleDocument } from '@/writing/posts/ArticleDocument'
import type { BlogPostMeta } from '@/writing/posts/BlogPostMeta'

/** A whole post: its metadata, body and figures. */
export type BlogPost = BlogPostMeta & {
	content: string
	markdown: string
	figures: BlogFigures
	document: ArticleDocument
}
