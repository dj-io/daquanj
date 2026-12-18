import Image from 'next/image'
import { Box } from '@/ui/primitives/Box'

type ScenePosterProps = {
	src: string
	bleed: number
	onShown: () => void
}

const SIZES = '(max-width: 768px) 90vw, 704px'

export function ScenePoster({ src, bleed, onShown }: ScenePosterProps) {
	return (
		<Box
			aria-hidden
			className='pointer-events-none absolute'
			style={{ inset: `${50 - 50 * bleed}%` }}
		>
			<Image
				src={src}
				alt=''
				fill
				priority
				sizes={SIZES}
				onLoad={(event) =>
					void event.currentTarget
						.decode()
						.catch(() => undefined)
						.then(() => requestAnimationFrame(onShown))
				}
				onError={onShown}
			/>
		</Box>
	)
}
