import Link from 'next/link'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'
import type { BlogPostMeta } from '@/writing/posts/BlogPostMeta'
import { PostAuthorLine } from '@/writing/posts/PostMeta/PostAuthorLine'
import { PostDateTopic } from '@/writing/posts/PostMeta/PostDateTopic'

/** A post as a row in the archive: date and topic, title, authors. */
export function PostListItem({ post }: { post: BlogPostMeta }) {
	return (
		<Box as='li' className='border-b border-border last:border-b-0'>
			<Link
				href={`/writing/${post.slug}`}
				className='group block px-5 py-6 transition-colors hover:bg-muted/40'
			>
				<PostDateTopic post={post} className='text-[13px]' />
				<Text tight
					as='h2'
					tone='default'
					weight='semibold'
					className='mt-2 text-[1.15rem] leading-snug'
				>
					{post.title}
				</Text>
				<PostAuthorLine
					post={post}
					readingLabel={(minutes) => `${minutes}m`}
					className='mt-2 text-[13px]'
				/>
			</Link>
		</Box>
	)
}
