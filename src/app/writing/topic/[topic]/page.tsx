import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostsByTopic } from '@/writing/posts/query/getPostsByTopic'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { getTopic } from '@/writing/topics/getTopic'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

type TopicParams = { params: Promise<{ topic: string }> }

/** One page per topic. */
export function generateStaticParams() {
	return Object.keys(BLOG_TOPICS).map((topic) => ({ topic }))
}

/** A topic page's title, description and canonical URL. */
export async function generateMetadata({ params }: TopicParams): Promise<Metadata> {
	const topic = getTopic((await params).topic)
	if (!topic) return {}

	const title = `${topic.label} · Writing`
	return {
		title,
		description: topic.description,
		openGraph: { title, description: topic.description, type: 'website' },
		alternates: { canonical: `/writing/topic/${topic.slug}` },
	}
}

/** The writing index, filtered to one topic. */
export default async function Page({ params }: TopicParams) {
	const topic = getTopic((await params).topic)
	if (!topic) notFound()
	return <WritingIndex posts={getPostsByTopic(topic.slug)} topic={topic.slug} />
}
