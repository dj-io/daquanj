import { ProseBody } from '@/ui/prose/ProseBody'
import type { EssayHeadings } from '@/writing/catalog/writingNav'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import {
	type EssayFigures,
	MarkdownBlock,
} from '@/writing/md/primitives/MarkdownBody/MarkdownBlock'

type MarkdownBodyProps = {
	blocks: ReadonlyArray<EssayBlock>
	figures: EssayFigures
	headings: EssayHeadings
}

export function MarkdownBody({ blocks, figures, headings }: MarkdownBodyProps) {
	return (
		<ProseBody>
			{blocks.map((block, index) => (
				<MarkdownBlock
					key={index}
					block={block}
					figures={figures}
					headings={headings}
				/>
			))}
		</ProseBody>
	)
}
