import { articleJsonResponse } from '@/writing/feeds/articleJsonResponse'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { postStaticParams } from '@/writing/posts/postStaticParams'

/** One file per published post. */
export function generateStaticParams() {
	return postStaticParams()
}

/** The post as JSON. */
export async function GET(_request: Request, context: SlugParams) {
	return articleJsonResponse(context)
}
