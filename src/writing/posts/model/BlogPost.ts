import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import type { ArticleDocument } from '@/writing/posts/model/ArticleDocument'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'

/** A whole post: its metadata, body and figures. */
export type BlogPost = BlogPostMeta & {
	content: string
	markdown: string
	figures: BlogFigures
	document: ArticleDocument
}
