import Image from 'next/image'
import { Box } from '@/ui/primitives/Box'

type ScenePosterProps = {
	src: string
	// Fires once decoded and painted, so the scene can take over.
	onShown: () => void
}

// 3.2 times the width of the box sizing its centrepiece.
const BLEED = '-inset-[110%]'
// On screen only briefly, so fetched at about half its drawn size.
const SIZES = '(max-width: 768px) 90vw, 704px'

// The page's first and largest paint, held until the scene takes over on the
// same frame.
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
