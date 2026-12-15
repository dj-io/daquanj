'use client'

import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

type RiseInProps = {
	shown: boolean
	/** Seconds: how long the rise takes, and how long it waits first. */
	duration: number
	delay: number
	/** Places it in its parent. */
	className?: string
	children: ReactNode
}

/**
 * Its content, lifted 12px into place as it fades in once `shown`, or
 * shown at once when the visitor prefers reduced motion.
 */
export function RiseIn({
	shown,
	duration,
	delay,
	className,
	children,
}: RiseInProps) {
	const reduceMotion = usePrefersReducedMotion()

	return (
		<motion.div
			initial={false}
			animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
			transition={{
				duration,
				delay: reduceMotion ? 0 : delay,
				ease: 'easeOut',
			}}
			className={className}
		>
			{children}
		</motion.div>
	)
}
