/** A season the medallion dresses up for. */
export type Season = 'christmas'

// From the first of December to Epiphany, the sixth of January.
const CHRISTMAS = { startMonth: 11, startDay: 1, endMonth: 0, endDay: 6 }

/** The season `date` falls in, if the medallion has one for it. */
export function currentSeason(date = new Date()): Season | undefined {
	const month = date.getMonth()
	const day = date.getDate()
	const { startMonth, startDay, endMonth, endDay } = CHRISTMAS
	const christmas =
		(month === startMonth && day >= startDay) ||
		(month === endMonth && day <= endDay)
	return christmas ? 'christmas' : undefined
}
