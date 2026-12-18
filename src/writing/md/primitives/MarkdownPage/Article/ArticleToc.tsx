import { TableOfContents } from '@/ui/TableOfContents/TableOfContents'
import { TableOfContentsItem } from '@/ui/TableOfContents/TableOfContentsItem'
import type { TocEntry } from '@/writing/md/parseEssayMarkdown'
import { ARTICLE_COPY } from '@/writing/md/primitives/MarkdownPage/articleCopy'

export function ArticleToc({ toc }: { toc: ReadonlyArray<TocEntry> }) {
	if (toc.length === 0) return null

	return (
		<TableOfContents label={ARTICLE_COPY.tableOfContents} className='mt-8'>
			{toc.map((entry) => (
				<TableOfContentsItem key={entry.id} href={`#${entry.id}`}>
					{entry.text}
				</TableOfContentsItem>
			))}
		</TableOfContents>
	)
}
