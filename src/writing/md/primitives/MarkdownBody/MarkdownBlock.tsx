import { ProseCodeBlock } from '@/ui/prose/blocks/ProseCodeBlock'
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

type MarkdownBlockProps = {
	block: EssayBlock
	headings: EssayHeadings
}

export function MarkdownBlock({ block, headings }: MarkdownBlockProps) {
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
		case 'table':
			return <Table header={block.header} rows={block.rows} />
		case 'rule':
			return <ProseRule />
	}
}
