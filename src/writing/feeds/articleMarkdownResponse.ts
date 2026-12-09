import { FEED_CACHE_CONTROL } from '@/writing/feeds/feedCacheControl'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { requirePost } from '@/writing/posts/requirePost'

/** A post as Markdown with front matter. */
export async function articleMarkdownResponse(props: SlugParams) {
	const post = await requirePost(props)

	return new Response(post.markdown, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': FEED_CACHE_CONTROL,
		},
	})
}
