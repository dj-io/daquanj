import { Text } from '@/ui/primitives/Text'

/** Career facts behind the years of experience. */
const CAREER = {
	startYear: 2021,
	/** Years away from the field, left out of the count. */
	gapYears: 1,
}

/** Name, years of experience and the year, as the footer's last item. */
export function Copyright() {
	const year = new Date().getFullYear()
	const yoe = year - CAREER.startYear - CAREER.gapYears

	return (
		<Text caps className='text-grit dark:text-[#9CA3AF]'>
			Da&apos;Quan Johnson · {yoe} YOE &copy; {year}
		</Text>
	)
}
