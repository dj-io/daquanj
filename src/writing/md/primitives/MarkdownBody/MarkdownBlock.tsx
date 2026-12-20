import type { ReactNode } from 'react'
import { ProseCodeBlock } from '@/ui/prose/blocks/ProseCodeBlock'
import { ProseFigure } from '@/ui/prose/blocks/ProseFigure'
import { ProseNote } from '@/ui/prose/blocks/ProseNote'
import { ProseRule } from '@/ui/prose/blocks/ProseRule'
import { PullQuote } from '@/ui/prose/blocks/PullQuote'
import { ProseParagraph } from '@/ui/prose/text/ProseParagraph'
import type { EssayHeadings } from '@/writing/catalog/writingNav'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import { List } from '@/writing/md/primitives/MarkdownBody/blocks/List'
import { SectionHeading } from '@/writing/md/primitives/MarkdownBody/blocks/SectionHeading'
import { Table } from '@/writing/md/primitives/MarkdownBody/blocks/Table'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'

export type EssayFigures = Readonly<Record<string, ReactNode>>

function figureNamed(figures: EssayFigures, name: string) {
	if (!(name in figures)) {
		throw new Error(`The essay doesn't pass a figure named "${name}".`)
	}
	return figures[name]
}

type MarkdownBlockProps = {
	block: EssayBlock
	figures: EssayFigures
	headings: EssayHeadings
}

export function MarkdownBlock({
	block,
	figures,
	headings,
}: MarkdownBlockProps) {
	switch (block.kind) {
		case 'heading':
			return <SectionHeading heading={block} headings={headings} />
		case 'paragraph':
			return (
				<ProseParagraph>
					<MarkdownInline tokens={block.tokens} />
				</ProseParagraph>
			)
		case 'list':
			return <List ordered={block.ordered} items={block.items} />
		case 'quote':
			return (
				<PullQuote id={block.id}>
					<MarkdownInline tokens={block.tokens} />
				</PullQuote>
			)
		case 'note':
			return (
				<ProseNote>
					<MarkdownInline tokens={block.tokens} />
				</ProseNote>
			)
		case 'code':
			return <ProseCodeBlock>{block.code}</ProseCodeBlock>
		case 'figure':
			return (
				<ProseFigure caption={<MarkdownInline tokens={block.caption} />}>
					{figureNamed(figures, block.name)}
				</ProseFigure>
			)
		case 'table':
			return <Table header={block.header} rows={block.rows} />
		case 'rule':
			return <ProseRule />
	}
}
