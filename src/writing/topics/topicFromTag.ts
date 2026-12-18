import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

// Throws for an unknown tag.
export function topicFromTag(tag: string): BlogTopicSlug {
	const topic = Object.values(BLOG_TOPICS).find((item) => item.label === tag)
	if (!topic) throw new Error(`Unknown article tag: ${tag}`)
	return topic.slug
}
