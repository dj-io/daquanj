import Image from 'next/image'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

export function CircleImage({
	alt,
	className,
	...props
}: ComponentProps<typeof Image>) {
	return (
		<Image
			alt={alt}
			className={cn('rounded-full object-cover', className)}
			{...props}
		/>
	)
}
