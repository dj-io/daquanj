'use client'

import { useMemo } from 'react'
import { MarginRail } from '@/ui/layout/MarginRail'
import { TableOfContents } from '@/ui/TableOfContents/TableOfContents'
import { TableOfContentsItem } from '@/ui/TableOfContents/TableOfContentsItem'
import { useActiveSection } from '@/ui/TableOfContents/useActiveSection'
import type { EssayHeadings } from '@/writing/catalog/writingNav'
import type { TocEntry } from '@/writing/md/parseEssayMarkdown'
import { ARTICLE_COPY } from '@/writing/md/primitives/MarkdownPage/articleCopy'

type ArticleTocProps = {
	toc: ReadonlyArray<TocEntry>
	headings: EssayHeadings
}

export function ArticleToc({ toc, headings }: ArticleTocProps) {
	const ids = useMemo(() => toc.map(({ id }) => id), [toc])
	const active = useActiveSection(ids)
	if (toc.length === 0) return null

	return (
		<MarginRail>
			<TableOfContents label={ARTICLE_COPY.tableOfContents}>
				{toc.map((entry) => (
					<TableOfContentsItem
						key={entry.id}
						href={`#${entry.id}`}
						number={headings === 'numbered' ? entry.number : undefined}
						active={entry.id === active}
					>
						{entry.text}
					</TableOfContentsItem>
				))}
			</TableOfContents>
		</MarginRail>
	)
}
