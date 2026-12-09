import { FramedImage } from '@/ui/media/FramedImage'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'
import { asString } from '@/writing/figures/spec/asString'

type ImageFigureProps = {
	spec: Record<string, unknown>
	priority?: boolean
}

/** A photo or illustration, with an optional title above it. */
export function ImageFigure({ spec, priority = false }: ImageFigureProps) {
	const src = asString(spec.src)
	const title = asString(spec.title)
	if (!src) throw new Error('image figure is missing spec.src')

	return (
		<Box>
			{title ? (
				<Text as='p' size='sm' tone='muted' align='center' leading='relaxed' className='mb-3'>
					{title}
				</Text>
			) : null}
			<FramedImage
				aspect={asString(spec.aspect) ?? '16 / 10'}
				src={src}
				alt={asString(spec.alt) ?? title ?? ''}
				priority={priority}
				sizes='(min-width: 768px) 768px, 100vw'
			/>

		</Box>
	)
}
