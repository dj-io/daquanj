/** A row of a table figure: its cells by column key. */
export type TableRowSpec = {
	cells: Record<string, string>
	/** Drawn with an accent, to single the row out. */
	highlight: boolean
}
