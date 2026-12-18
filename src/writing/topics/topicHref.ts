import type { BlogTopicSlug } from '@/writing/topics/blogTopics'

export function topicHref(topic: BlogTopicSlug) {
	return `/writing/topic/${topic}`
}
