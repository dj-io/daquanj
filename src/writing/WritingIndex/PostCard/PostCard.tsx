import { MediaCard } from '@/ui/MediaCard/MediaCard'
import { MediaCardBody } from '@/ui/MediaCard/MediaCardBody'
import { MediaCardFooter } from '@/ui/MediaCard/MediaCardFooter'
import { MediaCardSummary } from '@/ui/MediaCard/MediaCardSummary'
import { MediaCardTitle } from '@/ui/MediaCard/MediaCardTitle'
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
	const { size } = POST_CARD_VARIANTS[variant]

	return (
		<MediaCard href={`/writing/${post.slug}`}>
			<PostCardCover post={post} variant={variant} />
			<MediaCardBody size={size}>
				<PostDateTopic post={post} size='xs' />
				<MediaCardTitle size={size}>{post.title}</MediaCardTitle>
				<MediaCardSummary size={size}>{post.description}</MediaCardSummary>
				<MediaCardFooter>
					<PostAuthorLine
						post={post}
						readingLabel={(minutes) => `${minutes} min read`}
						size='xs'
					/>
				</MediaCardFooter>
			</MediaCardBody>
		</MediaCard>
	)
}
