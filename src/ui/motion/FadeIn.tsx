import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { FADE_IN_STYLES } from '@/ui/motion/fadeInStyles'

type FadeInProps = {
	/** Seconds after the first paint before it fades in. */
	delay: number
	/** Where it sits: placement only. */
	className?: string
	children: ReactNode
}

/** Content that fades in a moment after the page paints. */
export function FadeIn({ delay, className, children }: FadeInProps) {
	return (
		<Box style={{ animationDelay: `${delay}s` }} className={cn(FADE_IN_STYLES, className)}>
			{children}
		</Box>
	)
}
