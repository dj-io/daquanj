import { Box } from '@/ui/primitives/Box'
import { EmptyNote } from '@/ui/primitives/EmptyNote'
import { ScreenReaderOnly } from '@/ui/primitives/ScreenReaderOnly'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'
import { Archive } from '@/writing/WritingIndex/Archive/Archive'
import { LeadPosts } from '@/writing/WritingIndex/LeadPosts'
import { WRITING_INDEX_COPY } from '@/writing/WritingIndex/writingIndexCopy'

type WritingIndexProps = {
	posts: BlogPostMeta[]
	/** Opens the archive filtered to this topic. */
	topic?: BlogTopicSlug
}

/**
 * The writing index: the newest three as cards, the rest in the archive.
 * The cards are its title, so the heading is for screen readers.
 */
export function WritingIndex({ posts, topic }: WritingIndexProps) {
	const [lead, ...remaining] = posts

	return (
		<Box className='mx-auto w-full max-w-3xl'>
			<ScreenReaderOnly as='h1'>
				{topic
					? `${WRITING_INDEX_COPY.title}: ${BLOG_TOPICS[topic].label}`
					: WRITING_INDEX_COPY.title}
			</ScreenReaderOnly>
			{lead ? (
				<LeadPosts lead={lead} tiles={remaining.slice(0, 2)} />
			) : (
				<EmptyNote>{WRITING_INDEX_COPY.empty}</EmptyNote>

			)}
			<Archive posts={remaining.slice(2)} topic={topic} />
		</Box>
	)
}
