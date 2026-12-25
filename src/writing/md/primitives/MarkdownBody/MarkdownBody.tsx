import { ProseBody } from '@/ui/prose/ProseBody'
import type { EssayHeadings } from '@/writing/catalog/writingNav'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import { MarkdownBlock } from '@/writing/md/primitives/MarkdownBody/MarkdownBlock'

type MarkdownBodyProps = {
	blocks: ReadonlyArray<EssayBlock>
	headings: EssayHeadings
}

export function MarkdownBody({ blocks, headings }: MarkdownBodyProps) {
	return (
		<ProseBody>
			{blocks.map((block, index) => (
				<MarkdownBlock key={index} block={block} headings={headings} />
			))}
		</ProseBody>
	)
}
