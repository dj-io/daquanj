import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

/** One number in a stat grid. */
export type Stat = {
	label?: string
	value?: string
	delta?: string
	trend?: string
}

type StatCellProps = {
	stat: Stat
	first: boolean
	last: boolean
}

/** A stat's label, value and change, ruled off from its neighbours. */
export function StatCell({ stat, first, last }: StatCellProps) {
	return (
		<Box
			className={cn(
				'space-y-1 border-border py-6',
				!last && 'border-b sm:border-b-0 sm:border-r sm:pr-6',
				!first && 'sm:pl-6',
			)}
		>
			<Text as='p' size='sm' tone='muted'>
				{stat.label}
			</Text>
			<Text as='p' size='2xl' tone='default' className='tabular-nums'>
				{stat.value}
			</Text>
			{stat.delta ? (
				<Text as='p' size='xs' tone='muted' className='leading-snug'>
					{stat.delta}
				</Text>
			) : null}
		</Box>
	)
}
