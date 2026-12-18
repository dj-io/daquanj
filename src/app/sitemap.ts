import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/site/siteUrl'
import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { toUtcDate } from '@/writing/dates/toUtcDate'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { topicHref } from '@/writing/topics/topicHref'

export default function sitemap(): MetadataRoute.Sitemap {
	const posts = writingCatalog.essays()
	const latest = posts[0] ? toUtcDate(posts[0].date) : new Date()

	return [
		{ url: SITE_URL, lastModified: latest },
		{ url: `${SITE_URL}/writing`, lastModified: latest },
		...posts.map((post) => ({
			url: `${SITE_URL}${post.href}`,
			lastModified: toUtcDate(post.date),
		})),
		...Object.values(BLOG_TOPICS).flatMap((topic) => {
			const newest = posts.find((post) => post.topic === topic.slug)
			if (!newest) return []
			return [
				{
					url: `${SITE_URL}${topicHref(topic.slug)}`,
					lastModified: toUtcDate(newest.date),
				},
			]
		}),
	]
}
