import type { Metadata } from 'next'
import { getAuthor } from '@/writing/authors/getAuthor'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { getPostBySlug } from '@/writing/posts/getPostBySlug'

/** A post page's title, social cards, and links to its raw forms. */
export async function articleMetadata({ params }: SlugParams): Promise<Metadata> {
	const post = getPostBySlug((await params).slug)
	if (!post) return {}

	const authors = post.authors.map((id) => {
		const author = getAuthor(id)
		return author.url ? { name: author.name, url: author.url } : { name: author.name }
	})
	const images = post.image
		? [{ url: post.image, alt: post.imageAlt ?? post.title }]
		: undefined

	return {
		title: `${post.title} · Writing`,
		description: post.description,
		authors,
		openGraph: {
			title: post.title,
			description: post.description,
			type: 'article',
			publishedTime: `${post.date}T00:00:00.000Z`,
			authors: authors.map((author) => author.name),
			images,
		},
		twitter: {
			card: 'summary_large_image',
			title: post.title,
			description: post.description,
			images: post.image ? [post.image] : undefined,
		},
		alternates: {
			canonical: `/writing/${post.slug}`,
			types: {
				'application/json': `/writing/${post.slug}/article.json`,
				'text/markdown': `/writing/${post.slug}/index.md`,
			},
		},
	}
}
