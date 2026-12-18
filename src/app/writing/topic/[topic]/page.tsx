import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPostsByTopic } from '@/writing/posts/query/getPostsByTopic'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { getTopic } from '@/writing/topics/getTopic'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

type TopicParams = { params: Promise<{ topic: string }> }

export function generateStaticParams() {
	return Object.keys(BLOG_TOPICS).map((topic) => ({ topic }))
}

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

export default async function Page({ params }: TopicParams) {
	const topic = getTopic((await params).topic)
	if (!topic) notFound()
	return <WritingIndex posts={getPostsByTopic(topic.slug)} topic={topic.slug} />
}
