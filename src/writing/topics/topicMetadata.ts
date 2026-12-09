import type { Metadata } from 'next'
import { getTopic } from '@/writing/topics/getTopic'
import type { TopicParams } from '@/writing/topics/TopicParams'

/** A topic page's title, description and canonical URL. */
export async function topicMetadata({ params }: TopicParams): Promise<Metadata> {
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
