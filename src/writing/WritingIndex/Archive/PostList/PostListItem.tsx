import { LinkListItem } from '@/ui/LinkList/LinkListItem'
import { LinkListTitle } from '@/ui/LinkList/LinkListTitle'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { PostAuthorLine } from '@/writing/WritingIndex/PostMeta/PostAuthorLine'
import { PostDateTopic } from '@/writing/WritingIndex/PostMeta/PostDateTopic'

export function PostListItem({ post }: { post: EssayEntry }) {
	return (
		<LinkListItem href={post.href}>
			<PostDateTopic post={post} size='caption' />
			<LinkListTitle>{post.title}</LinkListTitle>
			<PostAuthorLine
				post={post}
				readingLabel={(minutes) => `${minutes}m`}
				size='caption'
				className='mt-2'
			/>
		</LinkListItem>
	)
}
