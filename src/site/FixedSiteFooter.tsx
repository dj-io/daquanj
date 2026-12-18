'use client'

import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { BottomFade } from '@/ui/layout/BottomFade'
import { INTRO_FADE } from '@/site/intro/introFade'
import { useIntroOver } from '@/site/intro/useIntroOver'
import { SiteFooter } from '@/site/SiteFooter/SiteFooter'

export function FixedSiteFooter() {
	const reduceMotion = usePrefersReducedMotion()
	const shown = useIntroOver()
	const fade = {
		initial: reduceMotion ? false : { opacity: 0 },
		animate: { opacity: shown ? 1 : 0 },
		transition: { duration: INTRO_FADE.durationSeconds },
	} as const

	return (
		<>
			<BottomFade layer='blur' {...fade} />
			<motion.div
				className='fixed inset-x-0 bottom-0 z-30'
				inert={!shown}
				{...fade}
			>
				<SiteFooter />
			</motion.div>
			<BottomFade layer='veil' {...fade} />
		</>
	)
}
