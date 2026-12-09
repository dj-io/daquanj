'use client'

import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { SearchField } from '@/ui/form/SearchField'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { type BlogTopicSlug, BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { PostList } from '@/writing/WritingIndex/Archive/PostList/PostList'
import { TopicDropdown } from '@/writing/WritingIndex/Archive/TopicDropdown/TopicDropdown'
import { useMemo, useState } from 'react'
import type { TopicFilter } from '@/writing/WritingIndex/Archive/TopicDropdown/topicFilters'

type ArchiveProps = {
	posts: BlogPostMeta[]
	topic?: BlogTopicSlug
}

function matchesQuery(post: BlogPostMeta, needle: string) {
	const topic = BLOG_TOPICS[post.topic].label
	return `${post.title} ${post.description} ${topic}`
		.toLowerCase()
		.includes(needle)
}

/** The archive's search and topic filter, and the posts that pass both. */
function useArchiveFilter(posts: BlogPostMeta[], topic?: BlogTopicSlug) {
	const [query, setQuery] = useState('')
	const [activeTopic, setActiveTopic] = useState<TopicFilter>(topic ?? 'all')
	const needle = query.trim().toLowerCase()

	const visiblePosts = useMemo(
		() =>
			posts.filter(
				(post) =>
					(activeTopic === 'all' || post.topic === activeTopic) &&
					(!needle || matchesQuery(post, needle)),
			),
		[activeTopic, needle, posts],
	)

	return {
		query,
		setQuery,
		activeTopic,
		setActiveTopic,
		visiblePosts,
		filtering: activeTopic !== 'all' || Boolean(needle),
	}
}

/** Older posts, filterable by topic and searchable. */
export function Archive({ posts, topic }: ArchiveProps) {
	const filter = useArchiveFilter(posts, topic)
	if (posts.length === 0 && !filter.filtering) return null

	return (
		<Box className='mt-10'>
			<Stack direction='row' align='center' className='mb-6 gap-3'>
				<TopicDropdown active={filter.activeTopic} onChange={filter.setActiveTopic} />
				<SearchField
					value={filter.query}
					onChange={filter.setQuery}
					label='Search writing'
					className='ml-auto w-[min(100%,13.5rem)] sm:w-56'
				/>
			</Stack>
			<PostList posts={filter.visiblePosts} />
		</Box>
	)
}
