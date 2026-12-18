import { ProseBody } from '@/ui/prose/ProseBody'
import type { EssayBlock } from '@/writing/md/parseEssayMarkdown'
import { MarkdownBlock } from '@/writing/md/primitives/MarkdownBody/MarkdownBlock'

type MarkdownBodyProps = { blocks: ReadonlyArray<EssayBlock> }

export function MarkdownBody({ blocks }: MarkdownBodyProps) {
	return (
		<ProseBody>
			{blocks.map((block, index) => (
				<MarkdownBlock key={index} block={block} />
			))}
		</ProseBody>
	)
}
