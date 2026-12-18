import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

type StatGridCellProps = {
	label?: string
	value?: string
	delta?: string
	first: boolean
	last: boolean
}

export function StatGridCell({ label, value, delta, first, last }: StatGridCellProps) {
	return (
		<Box
			className={cn(
				'space-y-1 border-border py-6',
				!last && 'border-b sm:border-b-0 sm:border-r sm:pr-6',
				!first && 'sm:pl-6',
			)}
		>
			<Text as='p' size='sm' tone='muted'>
				{label}
			</Text>
			<Text as='p' size='2xl' tone='default' tabular>
				{value}
			</Text>
			{delta ? (
				<Text as='p' size='xs' tone='muted' leading='snug'>
					{delta}
				</Text>
			) : null}
		</Box>
	)
}
