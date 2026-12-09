import { LinkList } from '@/ui/LinkList/LinkList'
import { Box } from '@/ui/primitives/Box'
import { EmptyNote } from '@/ui/primitives/EmptyNote'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { PostListItem } from '@/writing/WritingIndex/Archive/PostList/PostListItem'

type PostListProps = {
	posts: BlogPostMeta[]
	emptyLabel?: string
}

/** The archive's posts in a bordered list, or a note that none match. */
export function PostList({ posts, emptyLabel = 'No posts found' }: PostListProps) {
	return (
		<LinkList>
			{posts.length === 0 ? (
				<EmptyNote inset>{emptyLabel}</EmptyNote>
			) : (
				<Box as='ul'>
					{posts.map((post) => (
						<PostListItem key={post.slug} post={post} />
					))}
				</Box>
			)}
		</LinkList>
	)
}
