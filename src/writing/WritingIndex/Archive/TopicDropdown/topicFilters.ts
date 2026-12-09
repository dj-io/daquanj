import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

/** A topic to filter by, or every topic. */
export type TopicFilter = BlogTopicSlug | 'all'

/** The archive's topic filters: All, then each topic. */
export const TOPIC_FILTERS: { slug: TopicFilter; label: string }[] = [
	{ slug: 'all', label: 'All' },
	...Object.values(BLOG_TOPICS).map(({ slug, label }) => ({ slug, label })),
]
