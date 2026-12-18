import { FramedImage } from '@/ui/media/FramedImage'
import { Box } from '@/ui/primitives/Box'
import type { EssayCover } from '@/writing/catalog/writingNav'

export function ArticleCover({ cover }: { cover: EssayCover }) {
	return (
		<Box className='mt-8'>
			<FramedImage
				aspect='3 / 2'
				src={cover.src}
				alt={cover.alt}
				sizes='(min-width: 768px) 768px, 100vw'
				priority
			/>
		</Box>
	)
}
