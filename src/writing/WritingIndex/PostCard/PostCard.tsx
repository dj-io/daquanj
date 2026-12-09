import Link from 'next/link'
import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { PostAuthorLine } from '@/writing/WritingIndex/PostMeta/PostAuthorLine'
import { PostDateTopic } from '@/writing/WritingIndex/PostMeta/PostDateTopic'
import { PostCardCover } from '@/writing/WritingIndex/PostCard/PostCardCover'
import {
	POST_CARD_VARIANTS,
	type PostCardVariant,
} from '@/writing/WritingIndex/PostCard/postCardVariants'

type PostCardProps = {
	post: BlogPostMeta
	variant?: PostCardVariant
}

/** A post as a card: cover, date and topic, title, summary, authors. */
export function PostCard({ post, variant = 'tile' }: PostCardProps) {
	const styles = POST_CARD_VARIANTS[variant]

	return (
		<Link
			href={`/writing/${post.slug}`}
			className='group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors duration-300 hover:border-border'
		>
			<PostCardCover post={post} variant={variant} />
			<Stack className={cn('flex-1', styles.body)}>
				<PostDateTopic post={post} className='text-xs' />
				<Text tight
					as='h2'
					tone='default'
					weight='semibold'
					className={cn('mt-2', styles.title)}
				>
					{post.title}
				</Text>
				<Text as='p' tone='muted' className={cn('mt-2', styles.description)}>
					{post.description}
				</Text>
				<PostAuthorLine
					post={post}
					readingLabel={(minutes) => `${minutes} min read`}
					className='mt-auto pt-4 text-xs'
				/>
			</Stack>
		</Link>
	)
}
