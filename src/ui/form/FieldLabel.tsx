import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

/** A form field's label, above its control. */
export function FieldLabel({ className, ...props }: ComponentProps<'label'>) {
	return (
		<label className={cn('mb-1 block text-xs font-medium', className)} {...props} />
	)
}
