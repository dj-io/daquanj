import { LinkList } from '@/ui/LinkList/LinkList'
import { Box } from '@/ui/primitives/Box'
import { EmptyNote } from '@/ui/primitives/EmptyNote'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { PostListItem } from '@/writing/WritingIndex/Archive/PostList/PostListItem'

type PostListProps = {
	posts: EssayEntry[]
	emptyLabel?: string
}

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
