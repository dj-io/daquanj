import { Text } from '@/ui/primitives/Text'
import { CAREER } from '@/site/career'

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
