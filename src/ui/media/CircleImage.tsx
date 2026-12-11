import Image from 'next/image'
import type { ComponentProps } from 'react'
import { cn } from '@/ui/cn'

type CircleImageProps = ComponentProps<typeof Image> & {
	/** Hidden still holds its place, for something drawn over it a while. */
	shown?: boolean
}

/** An image cropped to a circle; `className` sizes it. */
export function CircleImage({
	alt,
	className,
	shown = true,
	...props
}: CircleImageProps) {
	return (
		<Image
			alt={alt}
			className={cn(
				'rounded-full object-cover',
				!shown && 'invisible',
				className,
			)}
			{...props}
		/>
	)
}
