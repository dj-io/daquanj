import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

/** The topic for a slug from a URL, or undefined if there's none. */
export function getTopic(slug: string) {
	if (!isTopicSlug(slug)) return undefined
	return BLOG_TOPICS[slug]
}

function isTopicSlug(value: string): value is BlogTopicSlug {
	return value in BLOG_TOPICS
}
