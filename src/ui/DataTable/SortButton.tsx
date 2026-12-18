import { Button } from '@/ui/shadcn/button'
import { Text } from '@/ui/primitives/Text'

type SortButtonProps = {
	label: string
	direction?: 'asc' | 'desc'
	onSort: () => void
}

export function SortButton({ label, direction, onSort }: SortButtonProps) {
	const arrow = direction === 'asc' ? '↑' : direction === 'desc' ? '↓' : '↕'

	return (
		<Button
			type='button'
			variant='ghost'
			size='sm'
			onClick={onSort}
			className='h-auto px-0 uppercase tracking-wider text-muted-foreground hover:text-foreground'
		>
			{label}
			<Text aria-hidden className='ml-1'>
				{arrow}
			</Text>
		</Button>
	)
}
