'use client'

import { motion } from 'motion/react'
import { Box } from '@/ui/primitives/Box'
import { CircleImage } from '@/ui/media/CircleImage'

type HeroAvatarProps = {
	/** Settled: small, above the heading. Before that, large and centered. */
	settled: boolean
	reduceMotion: boolean
	onSettled: () => void
}

/** Shared by the large and the settled avatar, so they glide as one. */
const LAYOUT_ID = 'hero-avatar'

/** One image for both sizes, so the settled avatar reuses the loaded file. */
const AVATAR_IMAGE = {
	src: '/images/gleam_crypto_punk.jpg',
	alt: 'DaquanJ',
	sizes: '(max-width: 768px) 72vw, 440px',
}

/**
 * The avatar: starts large in the middle of the screen, then glides into
 * place above the heading. Its place is held from the first paint and the
 * glide is a transform, so nothing on the page shifts as it lands. The two
 * sizes are separate elements (their keys), so the settled one arrives new
 * rather than the large one moving.
 */
export function HeroAvatar({ settled, reduceMotion, onSettled }: HeroAvatarProps) {
	const transition = {
		duration: reduceMotion ? 0 : 1.2,
		ease: [0.22, 1, 0.36, 1] as const,
	}

	return (
		<Box className='relative h-28 w-28'>
			{settled ? (
				<motion.div
					key='settled'
					layoutId={LAYOUT_ID}
					transition={transition}
					onLayoutAnimationComplete={onSettled}
					className='absolute inset-0'
				>
					<CircleImage {...AVATAR_IMAGE} fill />
				</motion.div>
			) : (
				<motion.div
					key='large'
					layoutId={LAYOUT_ID}
					transition={transition}
					className='fixed inset-0 z-50 m-auto h-[min(72vw,70svh,440px)] w-[min(72vw,70svh,440px)]'
				>
					<CircleImage {...AVATAR_IMAGE} fill priority />
				</motion.div>
			)}
		</Box>
	)
}
