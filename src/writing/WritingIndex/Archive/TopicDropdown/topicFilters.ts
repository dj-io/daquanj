import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

export type TopicFilter = BlogTopicSlug | 'all'

export const TOPIC_FILTERS: { slug: TopicFilter; label: string }[] = [
	{ slug: 'all', label: 'All' },
	...Object.values(BLOG_TOPICS).map(({ slug, label }) => ({ slug, label })),
]
