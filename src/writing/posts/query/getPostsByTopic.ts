import type { BlogTopicSlug } from '@/writing/topics/blogTopics'
import { getAllPosts } from '@/writing/posts/query/getAllPosts'

/** Every published post under a topic, newest first. */
export function getPostsByTopic(topic: BlogTopicSlug) {
	return getAllPosts().filter((post) => post.topic === topic)
}
