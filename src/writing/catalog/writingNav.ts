import type { BlogAuthorId } from '@/writing/authors/blogAuthors'
import type { BlogTopicSlug } from '@/writing/topics/blogTopics'

export type EssayCover = { src: string; alt: string; inArticle?: false }

export type EssayHeadings = 'plain' | 'numbered'

export type WritingNavEssay = {
	slug: string
	date: `${number}-${number}-${number}`
	cover?: EssayCover
	headings?: EssayHeadings
	authors?: BlogAuthorId[]
	draft?: boolean
}

export const WRITING_NAV: ReadonlyArray<{
	topic: BlogTopicSlug
	essays: ReadonlyArray<WritingNavEssay>
}> = [
	{ topic: 'research', essays: [] },
	{ topic: 'building', essays: [] },
	{
		topic: 'notes',
		essays: [
			{
				slug: 'a-blank-canvas',
				date: '2025-09-10',
				cover: {
					src: '/images/writing/a-blank-canvas.jpg',
					alt:
						'A painter\'s studio: Basquiat canvases lean against white walls ' +
						'around an orange canvas spread on a paint-spattered floor.',
				},
			},
			{
				slug: 'products-people-love',
				date: '2025-06-30',
				headings: 'numbered',
				cover: {
					src: '/images/writing/products-people-love.jpg',
					inArticle: false,
					alt:
						'Apple\'s logos over the years: the 1976 engraving of Newton ' +
						'under a tree, the rainbow apple, then aqua, black, chrome, ' +
						'glass and grey apples.',
				},
			},
		],
	},
]
