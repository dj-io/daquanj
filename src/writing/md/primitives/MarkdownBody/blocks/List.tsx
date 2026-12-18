import type { Token } from 'marked'
import { ProseBulletList } from '@/ui/prose/lists/ProseBulletList'
import { ProseListItem } from '@/ui/prose/lists/ProseListItem'
import { ProseNumberedList } from '@/ui/prose/lists/ProseNumberedList'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'

type ListProps = {
	ordered: boolean
	items: Token[][]
}

export function List({ ordered, items }: ListProps) {
	const ProseList = ordered ? ProseNumberedList : ProseBulletList
	return (
		<ProseList>
			{items.map((tokens, index) => (
				<ProseListItem key={index}>
					<MarkdownInline tokens={tokens} />
				</ProseListItem>
			))}
		</ProseList>
	)
}
