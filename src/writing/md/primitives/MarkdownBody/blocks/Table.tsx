import type { Token } from 'marked'
import { ProseTable } from '@/ui/prose/table/ProseTable'
import { ProseTableCell } from '@/ui/prose/table/ProseTableCell'
import { ProseTableHeader } from '@/ui/prose/table/ProseTableHeader'
import { ProseTableRow } from '@/ui/prose/table/ProseTableRow'
import { MarkdownInline } from '@/writing/md/primitives/MarkdownBody/MarkdownInline'

type TableProps = {
	header: Token[][]
	rows: Token[][][]
}

export function Table({ header, rows }: TableProps) {
	const head = header.map((tokens, index) => (
		<ProseTableHeader key={index}>
			<MarkdownInline tokens={tokens} />
		</ProseTableHeader>
	))

	return (
		<ProseTable head={head}>
			{rows.map((row, rowIndex) => (
				<ProseTableRow key={rowIndex}>
					{row.map((tokens, index) => (
						<ProseTableCell key={index}>
							<MarkdownInline tokens={tokens} />
						</ProseTableCell>
					))}
				</ProseTableRow>
			))}
		</ProseTable>
	)
}
