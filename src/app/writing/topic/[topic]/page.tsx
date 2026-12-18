import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { getTopic } from '@/writing/topics/getTopic'
import { topicHref } from '@/writing/topics/topicHref'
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
		alternates: { canonical: topicHref(topic.slug) },
	}
}

export default async function Page({ params }: TopicParams) {
	const topic = getTopic((await params).topic)
	if (!topic) notFound()
	return <WritingIndex posts={writingCatalog.essays(topic.slug)} topic={topic.slug} />
}
