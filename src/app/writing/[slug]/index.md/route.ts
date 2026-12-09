import { FEED_CACHE_CONTROL } from '@/app/writing/feedCacheControl'
import { requirePost } from '@/writing/posts/requirePost'
import { postStaticParams } from '@/writing/posts/postStaticParams'
import type { SlugParams } from '@/writing/posts/SlugParams'

/** One file per published post. */
export const generateStaticParams = postStaticParams

/** The post as Markdown with front matter. */
export async function GET(_request: Request, context: SlugParams) {
	const post = await requirePost(context)

	return new Response(post.markdown, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': FEED_CACHE_CONTROL,
		},
	})
}
