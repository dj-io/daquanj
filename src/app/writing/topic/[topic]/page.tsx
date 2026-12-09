import type { Metadata } from 'next'
import { TopicPage } from '@/writing/topics/TopicPage'
import { topicMetadata } from '@/writing/topics/topicMetadata'
import type { TopicParams } from '@/writing/topics/TopicParams'
import { topicStaticParams } from '@/writing/topics/topicStaticParams'

/** One page per topic. */
export function generateStaticParams() {
	return topicStaticParams()
}

/** The topic page's title and description. */
export async function generateMetadata(props: TopicParams): Promise<Metadata> {
	return topicMetadata(props)
}

/** The writing index for one topic. */
export default function Page(props: TopicParams) {
	return <TopicPage {...props} />
}
