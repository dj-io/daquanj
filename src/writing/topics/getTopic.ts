import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

export function getTopic(slug: string) {
	if (!isTopicSlug(slug)) return undefined
	return BLOG_TOPICS[slug]
}

function isTopicSlug(value: string): value is BlogTopicSlug {
	return value in BLOG_TOPICS
}
