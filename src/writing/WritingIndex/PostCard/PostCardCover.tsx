import Image from 'next/image'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { asString } from '@/writing/figures/spec/asString'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { PaintingCover } from '@/writing/WritingIndex/PostCard/PaintingCover'
import {
	POST_CARD_VARIANTS,
	type PostCardVariant,
} from '@/writing/WritingIndex/PostCard/postCardVariants'
import { TopicCover } from '@/writing/WritingIndex/PostCard/TopicCover'

type PostCardCoverProps = {
	post: BlogPostMeta
	variant: PostCardVariant
}

/** The top of a post card: its painting, its image, or its topic. */
export function PostCardCover({ post, variant }: PostCardCoverProps) {
	const cover = post.coverFigure
	const fromCover = cover?.kind === 'image'
	const src = fromCover ? asString(cover.spec.src) : post.image
	const alt = fromCover
		? (asString(cover.spec.alt) ?? asString(cover.spec.title) ?? post.title)
		: (post.imageAlt ?? post.title)

	return (
		<Box
			className={cn(
				'relative overflow-hidden bg-zinc-950',
				POST_CARD_VARIANTS[variant].cover,
			)}
		>
			{cover?.kind === 'painting' ? (
				<PaintingCover cover={cover} />
			) : src ? (
				<Image
					src={src}
					alt={alt}
					fill
					sizes={POST_CARD_VARIANTS[variant].coverSizes}
					className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
					priority={variant === 'lead'}
				/>
			) : (
				<TopicCover label={BLOG_TOPICS[post.topic].label} />
			)}
		</Box>
	)
}
