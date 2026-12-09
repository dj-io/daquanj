import Image from 'next/image'
import type { ComponentProps } from 'react'
import { Box } from '@/ui/primitives/Box'

type FramedImageProps = {
	/** The frame's CSS aspect ratio, e.g. '16 / 10'. */
	aspect: string
} & Omit<ComponentProps<typeof Image>, 'className' | 'fill'>

/** An image filling a rounded, dark frame of a fixed aspect ratio. */
export function FramedImage({ aspect, alt, ...props }: FramedImageProps) {
	return (
		<Box
			className='relative w-full overflow-hidden rounded-lg bg-zinc-950'
			style={{ aspectRatio: aspect }}
		>
			<Image alt={alt} fill className='object-cover' {...props} />
		</Box>
	)
}
