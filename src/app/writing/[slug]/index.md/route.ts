import { FEED_CACHE_CONTROL } from '@/app/writing/feedCacheControl'
import { requirePost } from '@/writing/posts/query/requirePost'
import { postStaticParams } from '@/writing/posts/query/postStaticParams'
import type { SlugParams } from '@/writing/posts/model/SlugParams'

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
