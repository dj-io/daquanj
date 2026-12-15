/** When a project ran: 'YYYY-MM' or 'YYYY-MM-DD'. Omit `end` while ongoing. */
export type ProjectDates = {
	start: string
	end?: string
}
