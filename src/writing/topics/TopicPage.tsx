import { notFound } from 'next/navigation'
import { getPostsByTopic } from '@/writing/posts/getPostsByTopic'
import { getTopic } from '@/writing/topics/getTopic'
import type { TopicParams } from '@/writing/topics/TopicParams'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

/** The writing index, filtered to one topic. */
export async function TopicPage({ params }: TopicParams) {
	const topic = getTopic((await params).topic)
	if (!topic) notFound()
	return <WritingIndex posts={getPostsByTopic(topic.slug)} topic={topic.slug} />
}
