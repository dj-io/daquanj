import Image from 'next/image'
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
				<Text as='p' size='sm' tone='muted' className='mb-3 text-center leading-relaxed'>
					{title}
				</Text>
			) : null}
			<Box
				className='relative w-full overflow-hidden rounded-lg bg-zinc-950'
				style={{ aspectRatio: asString(spec.aspect) ?? '16 / 10' }}
			>
				<Image
					src={src}
					alt={asString(spec.alt) ?? title ?? ''}
					fill
					priority={priority}
					sizes='(min-width: 768px) 768px, 100vw'
					className='object-cover'
				/>
			</Box>
		</Box>
	)
}
