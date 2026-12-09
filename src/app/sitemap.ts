import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/site/siteUrl'
import { toUtcDate } from '@/writing/dates/toUtcDate'
import { getAllPosts } from '@/writing/posts/query/getAllPosts'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'

/** sitemap.xml: home, the writing index, each post, and each topic with posts. */
export default function sitemap(): MetadataRoute.Sitemap {
	const posts = getAllPosts()
	const latest = posts[0] ? toUtcDate(posts[0].date) : new Date()

	return [
		{ url: SITE_URL, lastModified: latest },
		{ url: `${SITE_URL}/writing`, lastModified: latest },
		...posts.map((post) => ({
			url: `${SITE_URL}/writing/${post.slug}`,
			lastModified: toUtcDate(post.date),
		})),
		...Object.values(BLOG_TOPICS).flatMap((topic) => {
			const newest = posts.find((post) => post.topic === topic.slug)
			if (!newest) return []
			return [
				{
					url: `${SITE_URL}/writing/topic/${topic.slug}`,
					lastModified: toUtcDate(newest.date),
				},
			]
		}),
	]
}
