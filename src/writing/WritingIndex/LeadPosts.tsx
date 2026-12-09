import { TileGrid } from '@/ui/layout/TileGrid'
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
				<TileGrid>
					{tiles.map((post) => (
						<PostCard key={post.slug} post={post} variant='tile' />
					))}
				</TileGrid>
			)}
		</Box>
	)
}
