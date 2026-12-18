import { FEED_CACHE_CONTROL } from '@/app/writing/feedCacheControl'
import { requirePost } from '@/writing/posts/query/requirePost'
import { postStaticParams } from '@/writing/posts/query/postStaticParams'
import type { SlugParams } from '@/writing/posts/model/SlugParams'

export const generateStaticParams = postStaticParams

export async function GET(_request: Request, context: SlugParams) {
	const post = await requirePost(context)

	return Response.json(post.document, {
		headers: { 'Cache-Control': FEED_CACHE_CONTROL },
	})
}
