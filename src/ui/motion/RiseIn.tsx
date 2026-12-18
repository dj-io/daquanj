'use client'

import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

type RiseInProps = {
	shown: boolean
	// Seconds.
	duration: number
	delay: number
	className?: string
	children: ReactNode
}

// Shown at once when the visitor prefers reduced motion.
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
