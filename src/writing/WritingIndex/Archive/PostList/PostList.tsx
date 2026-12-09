import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { PostListItem } from '@/writing/WritingIndex/Archive/PostList/PostListItem'

type PostListProps = {
	posts: BlogPostMeta[]
	emptyLabel?: string
}

/** The archive's posts in a bordered list, or a note that none match. */
export function PostList({ posts, emptyLabel = 'No posts found' }: PostListProps) {
	return (
		<Box className='overflow-hidden rounded-2xl border border-border bg-card'>
			{posts.length === 0 ? (
				<Text as='p' size='sm' tone='muted' className='px-5 py-16'>
					{emptyLabel}
				</Text>
			) : (
				<Box as='ul'>
					{posts.map((post) => (
						<PostListItem key={post.slug} post={post} />
					))}
				</Box>
			)}
		</Box>
	)
}
