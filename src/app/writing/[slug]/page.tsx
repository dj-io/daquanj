import type { Metadata } from 'next'
import { ArticlePage } from '@/writing/Article/ArticlePage'
import { articleMetadata } from '@/writing/Article/articleMetadata'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { postStaticParams } from '@/writing/posts/postStaticParams'

/** One page per published post. */
export function generateStaticParams() {
	return postStaticParams()
}

/** The post's title, social cards and raw-form links. */
export async function generateMetadata(props: SlugParams): Promise<Metadata> {
	return articleMetadata(props)
}

/** A post. */
export default function Page(props: SlugParams) {
	return <ArticlePage {...props} />
}
