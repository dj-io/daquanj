import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

/** A button drawn as quiet text that brightens on hover. */
export function TextButton({ className, ...props }: ComponentProps<'button'>) {
	return (
		<button
			type='button'
			className={cn(
				'text-xs text-muted-foreground hover:text-foreground',
				className,
			)}
			{...props}
		/>
	)
}
