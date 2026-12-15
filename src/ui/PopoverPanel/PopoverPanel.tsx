import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { SURFACE_STYLES } from '@/ui/primitives/surfaceStyles'
import { PopoverContent } from '@/ui/shadcn/popover'

/** A popover's raised card: small type on the surface, with a shadow. */
export function PopoverPanel(props: Omit<ComponentProps<typeof PopoverContent>, 'className'>) {
	return <PopoverContent className={cn(SURFACE_STYLES, 'w-72 text-xs shadow-md')} {...props} />
}
