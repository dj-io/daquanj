import type { BlogCoverFigure } from '@/writing/figures/cover/BlogCoverFigure'
import type { BlogHeading } from '@/writing/headings/BlogHeading'
import type { BlogTopicSlug } from '@/writing/topics/blogTopics'

/** What lists and cards need to know about a post. */
export type BlogPostMeta = {
	slug: string
	title: string
	description: string
	date: string
	topic: BlogTopicSlug
	authors: string[]
	tag: string
	doi: string
	image?: string
	imageAlt?: string
	coverFigure?: BlogCoverFigure
	draft: boolean
	readingTime: number
	wordCount: number
	headings: BlogHeading[]
	figureIds: string[]
}
