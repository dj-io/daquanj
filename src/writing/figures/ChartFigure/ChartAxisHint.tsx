import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

const cornerStyles = {
	topLeft: 'left-0 top-0',
	bottomRight: 'right-0 bottom-8',
}

type ChartAxisHintProps = {
	corner: keyof typeof cornerStyles
	children: string
}

/** A note in a chart's corner on which way is good: '↑ better'. */
export function ChartAxisHint({ corner, children }: ChartAxisHintProps) {
	return (
		<Text
			as='p'
			size='xs'
			tone='accent'
			className={cn('absolute z-10', cornerStyles[corner])}

		>
			{children}
		</Text>
	)
}
