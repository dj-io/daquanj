import { ProseHeading } from '@/ui/prose/headings/ProseHeading'
import { ProseSubheading } from '@/ui/prose/headings/ProseSubheading'
import type { EssayHeadings } from '@/writing/catalog/writingNav'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'

type SectionHeadingProps = {
	heading: Extract<EssayBlock, { kind: 'heading' }>
	headings: EssayHeadings
}

export function SectionHeading({ heading, headings }: SectionHeadingProps) {
	const text = <MarkdownInline tokens={heading.tokens} />
	if (heading.depth === 3) {
		return <ProseSubheading id={heading.id}>{text}</ProseSubheading>
	}
	const number = headings === 'numbered' ? heading.number : undefined
	return (
		<ProseHeading id={heading.id} number={number}>
			{text}
		</ProseHeading>
	)
}
