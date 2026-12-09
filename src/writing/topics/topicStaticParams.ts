import { BLOG_TOPICS } from '@/writing/topics/blogTopics'

/** A route param per topic. */
export function topicStaticParams() {
	return Object.keys(BLOG_TOPICS).map((topic) => ({ topic }))
}
