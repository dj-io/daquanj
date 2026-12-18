import type { BlogCoverFigure } from '@/writing/figures/cover/BlogCoverFigure'
import type { BlogHeading } from '@/writing/headings/BlogHeading'
import type { BlogTopicSlug } from '@/writing/topics/blogTopics'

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
