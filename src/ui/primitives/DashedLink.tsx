import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'
import { DASHED_LINK_STYLES } from '@/ui/primitives/dashedLinkStyles'

/** An inline link with a dashed underline, for links inside prose. */
export function DashedLink({ className, ...props }: ComponentProps<'a'>) {
	return <a className={cn(DASHED_LINK_STYLES, className)} {...props} />
}
