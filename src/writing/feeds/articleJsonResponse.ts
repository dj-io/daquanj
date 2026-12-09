import { FEED_CACHE_CONTROL } from '@/writing/feeds/feedCacheControl'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { requirePost } from '@/writing/posts/requirePost'

/** A post as JSON: front matter, Markdown, headings and figures. */
export async function articleJsonResponse(props: SlugParams) {
	const post = await requirePost(props)

	return Response.json(post.document, {
		headers: { 'Cache-Control': FEED_CACHE_CONTROL },
	})
}
