import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

export function essayFile(topic: BlogTopicSlug, slug: string) {
	const pascal = slug.replace(/(?:^|-)(\w)/g, (_, letter: string) =>
		letter.toUpperCase(),
	)
	const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1)
	return `${BLOG_TOPICS[topic].label}/${pascal}/${camel}.md`
}
