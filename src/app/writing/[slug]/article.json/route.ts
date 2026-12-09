import { FEED_CACHE_CONTROL } from '@/app/writing/feedCacheControl'
import { requirePost } from '@/writing/posts/requirePost'
import { postStaticParams } from '@/writing/posts/postStaticParams'
import type { SlugParams } from '@/writing/posts/SlugParams'

/** One file per published post. */
export const generateStaticParams = postStaticParams

/** The post as JSON: front matter, Markdown, headings and figures. */
export async function GET(_request: Request, context: SlugParams) {
	const post = await requirePost(context)

	return Response.json(post.document, {
		headers: { 'Cache-Control': FEED_CACHE_CONTROL },
	})
}
