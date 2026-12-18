'use client'

import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

type RiseInProps = {
	shown: boolean
	durationSeconds: number
	delaySeconds: number
	className?: string
	children: ReactNode
}

export function RiseIn({
	shown,
	durationSeconds,
	delaySeconds,
	className,
	children,
}: RiseInProps) {
	const reduceMotion = usePrefersReducedMotion()

	return (
		<motion.div
			initial={false}
			animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
			transition={{
				duration: durationSeconds,
				delay: reduceMotion ? 0 : delaySeconds,
				ease: 'easeOut',
			}}
			className={className}
		>
			{children}
		</motion.div>
	)
}
