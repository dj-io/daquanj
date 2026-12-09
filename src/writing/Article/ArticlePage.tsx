import { Box } from '@/ui/primitives/Box'
import type { SlugParams } from '@/writing/feeds/SlugParams'
import { getAdjacentPosts } from '@/writing/posts/getAdjacentPosts'
import { requirePost } from '@/writing/posts/requirePost'
import { ArticleBody } from '@/writing/Article/ArticleBody'
import { ArticleHeader } from '@/writing/Article/ArticleHeader'
import { ArticleJsonLd } from '@/writing/Article/ArticleJsonLd'
import { ArticlePager } from '@/writing/Article/ArticlePager/ArticlePager'
import { ArticleToc } from '@/writing/Article/ArticleToc'

/** A post: contents, header, body, and the pager to its neighbours. */
export async function ArticlePage(props: SlugParams) {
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
