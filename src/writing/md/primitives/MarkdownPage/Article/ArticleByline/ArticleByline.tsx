import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { MetaLine } from '@/ui/typography/MetaLine'
import { AuthorAvatars } from '@/writing/authors/AuthorAvatars'
import { postAuthors } from '@/writing/authors/postAuthors'
import { formatPostDateLong } from '@/writing/dates/formatPostDateLong'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { BylineAuthors } from '@/writing/md/primitives/MarkdownPage/Article/ArticleByline/BylineAuthors'
import { ARTICLE_COPY } from '@/writing/md/primitives/MarkdownPage/articleCopy'

type ArticleBylineProps = {
	entry: Pick<EssayEntry, 'date' | 'readingTime' | 'authors'>
}

export function ArticleByline({ entry }: ArticleBylineProps) {
	return (
		<Stack direction='row' align='center' className='mt-5 gap-2.5'>
			<AuthorAvatars ids={entry.authors} />
			<MetaLine as='p' size='sm' wrap>
				<BylineAuthors authors={postAuthors(entry.authors)} />
				<Text aria-hidden>·</Text>
				<Text as='time' dateTime={entry.date}>
					{formatPostDateLong(entry.date)}
				</Text>
				<Text aria-hidden>·</Text>
				<Text>{ARTICLE_COPY.readingTime(entry.readingTime)}</Text>
			</MetaLine>
		</Stack>
	)
}
