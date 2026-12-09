import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { SURFACE_STYLES } from '@/ui/primitives/surfaceStyles'
import { PopoverContent } from '@/ui/shadcn/popover'

type PopoverPanelProps = Omit<ComponentProps<typeof PopoverContent>, 'className'> & {
	/** What a screen reader announces the card as. */
	label: string
}

/** A popover's raised card: small type on the surface, with a shadow. */
export function PopoverPanel({ label, ...props }: PopoverPanelProps) {
	return (
		<PopoverContent
			aria-label={label}
			className={cn(SURFACE_STYLES, 'w-72 text-xs shadow-md')}
			{...props}
		/>
	)
}
