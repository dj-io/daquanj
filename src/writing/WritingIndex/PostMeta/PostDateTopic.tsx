import { Text } from '@/ui/primitives/Text'
import { formatPostDate } from '@/writing/dates/formatPostDate'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'

type PostDateTopicProps = {
	post: Pick<BlogPostMeta, 'date' | 'topic'>
	size: 'xs' | 'caption'
}

/** 'Jun 1, 2025 · Research', above a post's title in lists and cards. */
export function PostDateTopic({ post, size }: PostDateTopicProps) {
	return (
		<Text as='p' tone='muted' size={size}>
			<Text as='time' dateTime={post.date}>
				{formatPostDate(post.date)}
			</Text>
			<Text aria-hidden> · </Text>
			<Text>{BLOG_TOPICS[post.topic].label}</Text>
		</Text>
	)
}
