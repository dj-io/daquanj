export type Season = 'christmas'

const CHRISTMAS = { startMonth: 12, startDay: 1, endMonth: 1, endDay: 6 }

export function currentSeason(date = new Date()): Season | undefined {
	const month = date.getMonth() + 1
	const day = date.getDate()
	const { startMonth, startDay, endMonth, endDay } = CHRISTMAS
	const christmas =
		(month === startMonth && day >= startDay) ||
		(month === endMonth && day <= endDay)
	return christmas ? 'christmas' : undefined
}
