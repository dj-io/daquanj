import { ProseHeading } from '@/ui/prose/headings/ProseHeading'
import { ProseSubheading } from '@/ui/prose/headings/ProseSubheading'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'

type SectionHeadingProps = {
	heading: Extract<EssayBlock, { kind: 'heading' }>
}

export function SectionHeading({ heading }: SectionHeadingProps) {
	const Heading = heading.depth === 2 ? ProseHeading : ProseSubheading
	return (
		<Heading id={heading.id}>
			<MarkdownInline tokens={heading.tokens} />
		</Heading>
	)
}
