import { MediaCardCover } from '@/ui/MediaCard/MediaCardCover'
import { MediaCardFallback } from '@/ui/MediaCard/MediaCardFallback'
import { MediaCardImage } from '@/ui/MediaCard/MediaCardImage'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import {
	POST_CARD_VARIANTS,
	type PostCardVariant,
} from '@/writing/WritingIndex/PostCard/postCardVariants'

type PostCardCoverProps = {
	post: EssayEntry
	variant: PostCardVariant
}

export function PostCardCover({ post, variant }: PostCardCoverProps) {
	const { size, coverSizes } = POST_CARD_VARIANTS[variant]

	return (
		<MediaCardCover size={size}>
			{post.cover ? (
				<MediaCardImage
					src={post.cover.src}
					alt={post.cover.alt}
					sizes={coverSizes}
					priority={variant === 'lead'}
				/>
			) : (
				<MediaCardFallback label={BLOG_TOPICS[post.topic].label} />
			)}
		</MediaCardCover>
	)
}
