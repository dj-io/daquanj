import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import type { BlogTopicSlug } from '@/writing/topics/blogTopics'
import { Archive } from '@/writing/WritingIndex/Archive/Archive'
import { LeadPosts } from '@/writing/WritingIndex/LeadPosts'

type WritingIndexProps = {
	posts: BlogPostMeta[]
	/** Opens the archive filtered to this topic. */
	topic?: BlogTopicSlug
}

/** The writing index: the newest three as cards, the rest in the archive. */
export function WritingIndex({ posts, topic }: WritingIndexProps) {
	const [lead, ...remaining] = posts

	return (
		<Box className='mx-auto w-full max-w-3xl'>
			{lead ? (
				<LeadPosts lead={lead} tiles={remaining.slice(0, 2)} />
			) : (
				<Text as='p' size='sm' tone='muted' className='py-16'>
					Nothing published yet.
				</Text>
			)}
			<Archive posts={remaining.slice(2)} topic={topic} />
		</Box>
	)
}
