import { MediaCardArt } from '@/ui/MediaCard/MediaCardArt'
import { MediaCardCover } from '@/ui/MediaCard/MediaCardCover'
import { MediaCardFallback } from '@/ui/MediaCard/MediaCardFallback'
import { MediaCardImage } from '@/ui/MediaCard/MediaCardImage'
import { PaintingFigure } from '@/writing/figures/PaintingFigure/PaintingFigure'
import { asString } from '@/writing/figures/spec/asString'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import {
	POST_CARD_VARIANTS,
	type PostCardVariant,
} from '@/writing/WritingIndex/PostCard/postCardVariants'

type PostCardCoverProps = {
	post: BlogPostMeta
	variant: PostCardVariant
}

/** The top of a post card: its painting, its image, or its topic. */
export function PostCardCover({ post, variant }: PostCardCoverProps) {
	const { size, coverSizes } = POST_CARD_VARIANTS[variant]
	const cover = post.coverFigure
	const fromCover = cover?.kind === 'image'
	const src = fromCover ? asString(cover.spec.src) : post.image
	const alt = fromCover
		? (asString(cover.spec.alt) ?? asString(cover.spec.title) ?? post.title)
		: (post.imageAlt ?? post.title)

	return (
		<MediaCardCover size={size}>
			{cover?.kind === 'painting' ? (
				<MediaCardArt>
					<PaintingFigure id={`${cover.id}-card`} spec={cover.spec} />
				</MediaCardArt>
			) : src ? (
				<MediaCardImage
					src={src}
					alt={alt}
					sizes={coverSizes}
					priority={variant === 'lead'}
				/>
			) : (
				<MediaCardFallback label={BLOG_TOPICS[post.topic].label} />
			)}
		</MediaCardCover>
	)
}
