/** The topics a post can be filed under, by slug. */
export const BLOG_TOPICS = {
	research: {
		slug: 'research',
		label: 'Research',
		description: 'Longer investigations into applied AI and how people think with machines.',
	},
	building: {
		slug: 'building',
		label: 'Building',
		description: 'How products actually get made — from customer spec to something you can ship.',
	},
	notes: {
		slug: 'notes',
		label: 'Notes',
		description: 'Shorter observations from the work of learning and making.',
	},
} as const

/** A topic's slug. */
export type BlogTopicSlug = keyof typeof BLOG_TOPICS
