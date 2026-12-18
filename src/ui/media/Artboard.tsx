import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

type ArtboardProps = {
	// Draws `currentColor` in the text colour.
	inked?: boolean
} & ComponentProps<'svg'>

export function Artboard({ inked = false, className, ...props }: ArtboardProps) {
	return (
		<svg
			className={cn('h-auto overflow-visible', inked && 'text-foreground', className)}
			{...props}
		/>
	)
}
