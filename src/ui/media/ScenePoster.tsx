import Image from 'next/image'
import { Box } from '@/ui/primitives/Box'

type ScenePosterProps = {
	src: string
	/** Fires once it's decoded and painted: the scene may take over. */
	onShown: () => void
}

// The frame spreads 3.2 times as wide as the box sizing its centrepiece.
const BLEED = '-inset-[110%]'
// On screen for a moment, so fetched at about half its drawn size.
const SIZES = '(max-width: 768px) 90vw, 704px'

/**
 * A 3D scene's opening frame, prerendered: the page's first and largest
 * paint, held until the scene loads and takes over on the same frame.
 */
export function ScenePoster({ src, onShown }: ScenePosterProps) {
	return (
		<Box aria-hidden className={`pointer-events-none absolute ${BLEED}`}>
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
