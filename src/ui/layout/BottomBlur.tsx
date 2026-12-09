import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { FADE_IN_STYLES } from '@/ui/motion/fadeInStyles'

/** Opaque at the bottom edge, clear at the top. */
const MASK =
	'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 24%, ' +
	'rgba(0,0,0,0.7) 48%, rgba(0,0,0,0.35) 72%, rgba(0,0,0,0.08) 90%, ' +
	'rgba(0,0,0,0) 100%)'

/**
 * A blurred band along the bottom of the viewport, for content to sit over.
 * It fades in `fadeInDelay` seconds after the page paints.
 */
export function BottomBlur({ fadeInDelay }: { fadeInDelay: number }) {
	return (
		<Box
			aria-hidden
			className={cn(
				FADE_IN_STYLES,
				'pointer-events-none fixed left-0 right-0 z-20 h-26 bg-background/40 backdrop-blur-2xl',
			)}
			style={{
				bottom: '-2px',
				WebkitMaskImage: MASK,
				maskImage: MASK,
				animationDelay: `${fadeInDelay}s`,
			}}
		/>
	)
}
