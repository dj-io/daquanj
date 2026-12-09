import Image from 'next/image'
import type { ComponentProps } from 'react'

/** A cover photo filling its frame, easing larger on hover. */
export function MediaCardImage({
	alt,
	...props
}: Omit<ComponentProps<typeof Image>, 'className' | 'fill'>) {
	return (
		<Image
			alt={alt}
			fill
			className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
			{...props}
		/>
	)
}
