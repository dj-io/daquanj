import { ChevronDownIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { PILL_STYLES } from '@/ui/form/pillStyles'
import { DropdownMenuTrigger } from '@/ui/shadcn/dropdown-menu'

/** A pill showing the current choice, its chevron flipping while open. */
export function PillMenuTrigger({
	children,
	...props
}: Omit<ComponentProps<typeof DropdownMenuTrigger>, 'className'>) {
	return (
		<DropdownMenuTrigger
			className={cn(PILL_STYLES, 'inline-flex items-center gap-1.5 border-border/80 px-3.5 hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-accent/60 [&[data-state=open]_svg]:rotate-180')}
			{...props}
		>
			{children}
			<ChevronDownIcon className='size-3.5 text-muted-foreground transition-transform duration-200' />
		</DropdownMenuTrigger>
	)
}
