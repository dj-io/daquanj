import type { Metadata } from 'next'
import { Box } from '@/ui/primitives/Box'
import { getAuthor } from '@/writing/authors/getAuthor'
import { ArticleBody } from '@/writing/Article/ArticleBody/ArticleBody'
import { ArticleHeader } from '@/writing/Article/ArticleHeader'
import { ArticleJsonLd } from '@/writing/Article/ArticleJsonLd'
import { ArticlePager } from '@/writing/Article/ArticlePager/ArticlePager'
import { ArticleToc } from '@/writing/Article/ArticleToc'
import { getAdjacentPosts } from '@/writing/posts/query/getAdjacentPosts'
import { getPostBySlug } from '@/writing/posts/query/getPostBySlug'
import { requirePost } from '@/writing/posts/query/requirePost'
import { postStaticParams } from '@/writing/posts/query/postStaticParams'
import type { SlugParams } from '@/writing/posts/model/SlugParams'

/** One page per published post. */
export const generateStaticParams = postStaticParams

/** A post page's title, social cards, and links to its raw forms. */
export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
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

/** A post: contents, header, body, and the pager to its neighbours. */
export default async function Page(props: SlugParams) {
	const post = await requirePost(props)
	const { older, newer } = getAdjacentPosts(post.slug)

	return (
		<>
			<ArticleJsonLd post={post} />
			<Box as='article' className='mx-auto w-full max-w-3xl pb-28'>
				<ArticleToc headings={post.headings} />
				<ArticleHeader post={post} />
				<ArticleBody post={post} />
			</Box>
			<ArticlePager older={older} newer={newer} />
		</>
	)
}
