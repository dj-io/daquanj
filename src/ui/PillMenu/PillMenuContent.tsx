import type { ComponentProps } from 'react'
import { DropdownMenuContent } from '@/ui/shadcn/dropdown-menu'

/** The menu a pill opens: a rounded panel of choices. */
export function PillMenuContent(
	props: Omit<ComponentProps<typeof DropdownMenuContent>, 'className'>,
) {
	return (
		<DropdownMenuContent
			className='min-w-40 rounded-xl border-border/80 bg-popover p-1.5 shadow-lg'
			{...props}
		/>
	)
}
