import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

type ArtboardProps = {
	/** Draw `currentColor` in the text colour. */
	inked?: boolean
} & ComponentProps<'svg'>

/** An SVG drawing that scales to its width and may draw past its edges. */
export function Artboard({ inked = false, className, ...props }: ArtboardProps) {
	return (
		<svg
			className={cn('h-auto overflow-visible', inked && 'text-foreground', className)}
			{...props}
		/>
	)
}
