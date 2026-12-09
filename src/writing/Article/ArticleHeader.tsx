import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { ArticleByline } from '@/writing/Article/ArticleByline/ArticleByline'

/** The post's topic, title, summary and byline. */
export function ArticleHeader({ post }: { post: BlogPost }) {
	const topic = BLOG_TOPICS[post.topic]

	return (
		<>
			<Text as='p' size='sm' tone='muted' className='mt-10'>
				<QuietLink href={`/writing/topic/${topic.slug}`}>{topic.label}</QuietLink>
			</Text>
			<Text tight
				as='h1'
				tone='default'
				weight='bold'
				className='mt-3 text-[2.35rem] leading-[1.12] sm:text-5xl'
			>
				{post.title}
			</Text>
			<Text as='p' size='lg' tone='muted' className='mt-3 max-w-2xl leading-7'>
				{post.description}
			</Text>
			<ArticleByline post={post} />
		</>
	)
}
