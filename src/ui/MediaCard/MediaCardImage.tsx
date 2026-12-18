import Image from 'next/image'
import type { ComponentProps } from 'react'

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
