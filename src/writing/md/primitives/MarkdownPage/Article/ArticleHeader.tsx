import type { Token } from 'marked'
import { QuietLink } from '@/ui/primitives/QuietLink'
import { Text } from '@/ui/primitives/Text'
import { PageTitle } from '@/ui/typography/PageTitle'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'
import { ArticleByline } from '@/writing/md/primitives/MarkdownPage/Article/ArticleByline/ArticleByline'
import { BLOG_TOPICS } from '@/writing/topics/blogTopics'
import { topicHref } from '@/writing/topics/topicHref'

type ArticleHeaderProps = {
	entry: EssayEntry
	lead: Token[]
}

export function ArticleHeader({ entry, lead }: ArticleHeaderProps) {
	const topic = BLOG_TOPICS[entry.topic]

	return (
		<>
			<Text as='p' size='sm' tone='muted' className='mt-10'>
				<QuietLink href={topicHref(topic.slug)}>{topic.label}</QuietLink>
			</Text>
			<PageTitle className='mt-3'>{entry.title}</PageTitle>
			<Text as='p' size='lg' tone='muted' leading='lead' className='mt-3 max-w-2xl'>
				<MarkdownInline tokens={lead} />
			</Text>
			<ArticleByline entry={entry} />
		</>
	)
}
