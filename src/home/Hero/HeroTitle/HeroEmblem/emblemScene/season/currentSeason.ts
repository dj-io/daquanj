export type Season = 'christmas'

// From 1 December to Epiphany, 6 January (months are 0-based).
const CHRISTMAS = { startMonth: 11, startDay: 1, endMonth: 0, endDay: 6 }

export function currentSeason(date = new Date()): Season | undefined {
	const month = date.getMonth()
	const day = date.getDate()
	const { startMonth, startDay, endMonth, endDay } = CHRISTMAS
	const christmas =
		(month === startMonth && day >= startDay) ||
		(month === endMonth && day <= endDay)
	return christmas ? 'christmas' : undefined
}
