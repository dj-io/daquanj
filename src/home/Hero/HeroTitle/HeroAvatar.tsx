'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

type HeroAvatarProps = {
	/** Settled: small, above the heading. Before that, large and centered. */
	settled: boolean
	reduceMotion: boolean
	onSettled: () => void
}

/**
 * The avatar: starts large in the middle of the screen, then glides into
 * place above the heading.
 */
export function HeroAvatar({ settled, reduceMotion, onSettled }: HeroAvatarProps) {
	return (
		<motion.div
			layout
			initial={false}
			transition={{
				duration: reduceMotion ? 0 : 1.2,
				ease: [0.22, 1, 0.36, 1],
			}}
			onLayoutAnimationComplete={onSettled}
			className={
				settled
					? 'relative h-28 w-28'
					: 'fixed inset-0 z-50 m-auto h-[min(72vw,70svh,440px)] w-[min(72vw,70svh,440px)]'
			}
		>
			<Image
				src='/images/gleam_crypto_punk.jpg'
				alt='DaquanJ'
				fill
				priority
				sizes='(max-width: 768px) 72vw, 440px'
				className='rounded-full object-cover'
			/>
		</motion.div>
	)
}
