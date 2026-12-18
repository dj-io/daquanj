import { TileGrid } from '@/ui/layout/TileGrid'
import { Box } from '@/ui/primitives/Box'

import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { PostCard } from '@/writing/WritingIndex/PostCard/PostCard'

type LeadPostsProps = {
	lead: EssayEntry
	tiles: EssayEntry[]
}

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
