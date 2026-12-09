'use client'

import { COPY, INTRO_FADE_DURATION } from '@/lib/constants'
import type { Copy, HeroRole } from '@/lib/types'
import Image from 'next/image'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { useIntro } from './intro-provider'

function HeroCopyBody ({ copy }: { copy: Copy }) {
	const { body, bodyLinks } = copy
	if (!bodyLinks?.length) return body

	const hits = bodyLinks
		.map((link) => ({
			...link,
			index: body.indexOf(link.label),
		}))
		.filter((link) => link.index !== -1)
		.sort((a, b) => a.index - b.index)

	if (!hits.length) return body

	const nodes = []
	let cursor = 0

	for (const hit of hits) {
		if (hit.index > cursor) {
			nodes.push(body.slice(cursor, hit.index))
		}

		nodes.push(
			<a
				key={hit.label}
				href={hit.href}
				target="_blank"
				rel="noreferrer"
				className="underline decoration-dashed decoration-current/70 underline-offset-[0.22em] transition-colors hover:text-grit hover:decoration-grit"
			>
				{hit.label}
			</a>,
		)
		cursor = hit.index + hit.label.length
	}

	if (cursor < body.length) nodes.push(body.slice(cursor))

	return <>{nodes}</>
}

interface HeroTitleProps {
	introComplete: boolean
	role: HeroRole
}

export function HeroTitle ({ introComplete, role }: HeroTitleProps) {
	const shouldReduceMotion = usePrefersReducedMotion()
	const { completeIntro } = useIntro()
	const showContent = introComplete || shouldReduceMotion
	const copy = COPY[role]

	return (
		<div className='z-10 flex flex-col gap-18 items-center text-center justify-center max-w-3xl'>
			<motion.div
				layout
				initial={false}
				transition={{
					duration: shouldReduceMotion ? 0 : 1.2,
					ease: [0.22, 1, 0.36, 1],
				}}
				onLayoutAnimationComplete={() => {
					if (introComplete) completeIntro()
				}}
				className={
					showContent
						? 'relative h-28 w-28'
						: 'fixed inset-0 z-50 m-auto h-[min(72vw,70svh,440px)] w-[min(72vw,70svh,440px)]'
				}
			>
				<Image
					src="/images/gleam_crypto_punk.jpg"
					alt="DaquanJ"
					fill
					priority
					sizes="(max-width: 768px) 72vw, 440px"
					className="rounded-full object-cover"
				/>
			</motion.div>
			<motion.h1
				initial={false}
				animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
				transition={{
				duration: INTRO_FADE_DURATION,
					delay: shouldReduceMotion ? 0 : 0.15,
					ease: 'easeOut',
				}}
				className="text-2xl md:text-3xl text-grit leading-snug italic font-crimson"
			>
				{copy.heading}{' '}
				<span className="text-muted-foreground">
					<HeroCopyBody copy={copy} />
				</span>
			</motion.h1>
		</div>
	)
}
