import { Box } from '@/ui/primitives/Box'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { PostCard } from '@/writing/WritingIndex/PostCard/PostCard'

type LeadPostsProps = {
	lead: BlogPostMeta
	tiles: BlogPostMeta[]
}

/** The newest post as a big card, then up to two more as tiles. */
export function LeadPosts({ lead, tiles }: LeadPostsProps) {
	return (
		<Box className='space-y-4'>
			<PostCard post={lead} variant='lead' />
			{tiles.length > 0 && (
				<Box className='grid grid-cols-2 gap-4'>
					{tiles.map((post) => (
						<PostCard key={post.slug} post={post} variant='tile' />
					))}
				</Box>
			)}
		</Box>
	)
}
