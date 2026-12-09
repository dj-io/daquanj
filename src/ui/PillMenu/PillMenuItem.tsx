import { CheckIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Text } from '@/ui/primitives/Text'
import { DropdownMenuItem } from '@/ui/shadcn/dropdown-menu'

type PillMenuItemProps = {
	/** The current choice, ticked. */
	checked: boolean
} & Omit<ComponentProps<typeof DropdownMenuItem>, 'className'>

/** A choice in a pill's menu. */
export function PillMenuItem({ checked, children, ...props }: PillMenuItemProps) {
	return (
		<DropdownMenuItem
			className='cursor-pointer justify-between rounded-lg px-3 py-2.5 text-sm'
			{...props}
		>
			<Text>{children}</Text>
			{checked && <CheckIcon className='size-3.5 text-foreground' />}
		</DropdownMenuItem>
	)
}
