import { LinkListItem } from '@/ui/LinkList/LinkListItem'
import { LinkListTitle } from '@/ui/LinkList/LinkListTitle'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { PostAuthorLine } from '@/writing/WritingIndex/postMeta/PostAuthorLine'
import { PostDateTopic } from '@/writing/WritingIndex/postMeta/PostDateTopic'

/** A post as a row in the archive: date and topic, title, authors. */
export function PostListItem({ post }: { post: BlogPostMeta }) {
	return (
		<LinkListItem href={`/writing/${post.slug}`}>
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
