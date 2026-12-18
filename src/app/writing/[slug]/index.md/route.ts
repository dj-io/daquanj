import { notFound } from 'next/navigation'
import { FEED_CACHE_CONTROL } from '@/app/writing/feedCacheControl'
import { writingCatalog } from '@/writing/catalog/writingCatalog'

export function generateStaticParams() {
	return writingCatalog.slugs()
}

export async function GET(
	_request: Request,
	{ params }: RouteContext<'/writing/[slug]/index.md'>,
) {
	const source = writingCatalog.source((await params).slug)
	if (!source) notFound()

	return new Response(source.published, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': FEED_CACHE_CONTROL,
		},
	})
}
