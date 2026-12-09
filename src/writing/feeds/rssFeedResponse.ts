import { SITE_URL } from '@/site/siteUrl'
import { toUtcDate } from '@/writing/dates/toUtcDate'
import { FEED_CACHE_CONTROL } from '@/writing/feeds/feedCacheControl'
import type { BlogPost } from '@/writing/posts/BlogPost'
import { getAllPosts } from '@/writing/posts/getAllPosts'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'

/** The writing section's RSS feed. */
export function rssFeedResponse() {
	const posts = getAllPosts()
	const latest = posts[0] ? toUtcDate(posts[0].date) : new Date()
	const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>Da'Quan Johnson — Writing</title>
		<link>${SITE_URL}/writing</link>
		<atom:link href="${SITE_URL}/writing/rss.xml" rel="self" type="application/rss+xml" />
		<description>Field notes from applied AI, shipping software, and the work of thinking clearly.</description>
		<language>en-us</language>
		<lastBuildDate>${latest.toUTCString()}</lastBuildDate>
		${posts.map(feedItem).join('')}
	</channel>
</rss>`

	return new Response(feed, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': FEED_CACHE_CONTROL,
		},
	})
}

function feedItem(post: BlogPost) {
	const url = `${SITE_URL}/writing/${post.slug}`
	return `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${url}</link>
			<guid>${url}</guid>
			<pubDate>${toUtcDate(post.date).toUTCString()}</pubDate>
			<category>${escapeXml(BLOG_TOPICS[post.topic].label)}</category>
			<description>${escapeXml(post.description)}</description>
		</item>`
}

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
}
