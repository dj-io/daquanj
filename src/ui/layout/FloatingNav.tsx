import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { FADE_IN_STYLES } from '@/ui/motion/fadeInStyles'

type FloatingNavProps = {
	/** Slid up out of view; it then takes no clicks or focus. */
	stowed: boolean
	/** Seconds after the first paint before it fades in. */
	fadeInDelay: number
	/** Where it floats: placement only. */
	className?: string
	children: ReactNode
}

/**
 * A nav floating over the page. It fades in after `fadeInDelay` and slides
 * up out of view while `stowed`. CSS plays both, so the fade starts with the
 * first paint rather than after the scripts, and reduced motion skips them.
 */
export function FloatingNav({ stowed, fadeInDelay, className, children }: FloatingNavProps) {
	return (
		<Box
			as='nav'
			inert={stowed}
			style={{ animationDelay: `${fadeInDelay}s` }}
			className={cn(
				FADE_IN_STYLES,
				'transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
				stowed && '-translate-y-[120%] opacity-0',
				className,
			)}
		>
			{children}
		</Box>
	)
}
