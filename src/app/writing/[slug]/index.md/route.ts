import { articleMarkdownResponse } from '@/writing/feeds/articleMarkdownResponse'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { postStaticParams } from '@/writing/posts/postStaticParams'

/** One file per published post. */
export function generateStaticParams() {
	return postStaticParams()
}

/** The post as Markdown. */
export async function GET(_request: Request, context: SlugParams) {
	return articleMarkdownResponse(context)
}
