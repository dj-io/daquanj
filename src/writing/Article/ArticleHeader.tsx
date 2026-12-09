import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import { PageTitle } from '@/ui/typography/PageTitle'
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
			<PageTitle className='mt-3'>{post.title}</PageTitle>
			<Text as='p' size='lg' tone='muted' leading='lead' className='mt-3 max-w-2xl'>

				{post.description}
			</Text>
			<ArticleByline post={post} />
		</>
	)
}
