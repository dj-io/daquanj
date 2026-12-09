import { Button } from '@/ui/shadcn/button'
import { Text } from '@/ui/primitives/Text'

type DataTableSortButtonProps = {
	label: string
	/** How the table is sorted by this column, if it is. */
	direction?: 'asc' | 'desc'
	onSort: () => void
}

/** A column heading that sorts the table, with an arrow for its order. */
export function DataTableSortButton({ label, direction, onSort }: DataTableSortButtonProps) {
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
