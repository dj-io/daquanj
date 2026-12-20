import { Box } from '@/ui/primitives/Box'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import type { EssayDocument } from '@/writing/md/parseEssayMarkdown'
import type { EssayFigures } from '@/writing/md/primitives/MarkdownBody/MarkdownBlock'
import { MarkdownBody } from '@/writing/md/primitives/MarkdownBody/MarkdownBody'
import { ArticleCover } from '@/writing/md/primitives/MarkdownPage/Article/ArticleCover'
import { ArticleHeader } from '@/writing/md/primitives/MarkdownPage/Article/ArticleHeader'
import { ArticleToc } from '@/writing/md/primitives/MarkdownPage/Article/ArticleToc'

type ArticleProps = {
	entry: EssayEntry
	document: EssayDocument
	figures: EssayFigures
}

export function Article({ entry, document, figures }: ArticleProps) {
	return (
		<>
			<ArticleHeader entry={entry} lead={document.lead} />
			{entry.cover && entry.cover.inArticle !== false ? (
				<ArticleCover cover={entry.cover} />
			) : null}
			<Box className='relative'>
				<ArticleToc toc={document.toc} headings={entry.headings} />
				<MarkdownBody
					blocks={document.blocks}
					figures={figures}
					headings={entry.headings}
				/>
			</Box>
		</>
	)
}
