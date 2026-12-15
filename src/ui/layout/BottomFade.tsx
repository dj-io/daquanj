'use client'

import { motion, type HTMLMotionProps } from 'motion/react'
import { cn } from '@/ui/cn'

// Opaque at the bottom edge, clear at the top.
const MASK =
	'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 24%, ' +
	'rgba(0,0,0,0.7) 48%, rgba(0,0,0,0.35) 72%, rgba(0,0,0,0.08) 90%, ' +
	'rgba(0,0,0,0) 100%)'

// The fade's two layers. `blur` frosts the page scrolling under whatever
// sits in the band; `veil` lays the page's colour over it, so it recedes.
// The veil doesn't blur: blurring what sits in the band smears it into
// soft boxes.
const LAYERS = {
	blur: 'z-20 backdrop-blur-2xl',
	veil: 'z-40 bg-background/55',
}

type BottomFadeProps = {
	layer: keyof typeof LAYERS
} & HTMLMotionProps<'div'>

/**
 * A band along the bottom of the viewport that fades the page into it.
 * Put the `blur` layer under the band's content and the `veil` over it.
 */
export function BottomFade({ layer, ...props }: BottomFadeProps) {
	return (
		<motion.div
			aria-hidden
			className={cn(
				'pointer-events-none fixed left-0 right-0 h-26',
				LAYERS[layer],
			)}
			style={{ bottom: '-2px', WebkitMaskImage: MASK, maskImage: MASK }}
			{...props}
		/>
	)
}
