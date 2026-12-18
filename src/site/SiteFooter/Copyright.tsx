import { Text } from '@/ui/primitives/Text'

const CAREER = {
	startYear: 2021,
	gapYears: 1,
}

export function Copyright() {
	const year = new Date().getFullYear()
	const yoe = year - CAREER.startYear - CAREER.gapYears

	return (
		<Text caps tone='signature'>
			Da&apos;Quan Johnson · {yoe} YOE &copy; {year}
		</Text>
	)
}
