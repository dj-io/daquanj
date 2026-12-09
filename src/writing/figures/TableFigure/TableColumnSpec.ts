/** A column of a table figure. */
export type TableColumnSpec = {
	key: string
	label: string
	align: 'left' | 'right' | 'center'
	monospace?: boolean
}
