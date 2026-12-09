import { Box } from '@/ui/primitives/Box'
import { EmptyNote } from '@/ui/primitives/EmptyNote'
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
				<EmptyNote>Nothing published yet.</EmptyNote>

			)}
			<Archive posts={remaining.slice(2)} topic={topic} />
		</Box>
	)
}
