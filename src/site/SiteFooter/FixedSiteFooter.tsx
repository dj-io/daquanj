'use client'

import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { INTRO_FADE } from '@/site/intro/introFade'
import { FooterLinks } from '@/site/SiteFooter/FooterLinks'
import { FooterFade } from '@/site/SiteFooter/FooterFade'

/**
 * The footer pinned to the bottom of the viewport, over a blurred fade, both
 * fading in once the intro is done.
 */
export function FixedSiteFooter() {
	const fade = introFadeProps(usePrefersReducedMotion(), INTRO_FADE)

	return (
		<>
			<motion.footer className='fixed bottom-0 left-0 right-0 z-20' {...fade}>
				<FooterLinks />
			</motion.footer>
			<FooterFade {...fade} />
		</>
	)
}

/**
 * Motion props that fade an element in after the intro, or show it at once
 * when the visitor prefers reduced motion.
 * @param timing seconds: how long the fade lasts and how long it waits.
 */
function introFadeProps(
	reduceMotion: boolean,
	timing: { duration: number; delay: number },
) {
	return {
		initial: reduceMotion ? false : { opacity: 0 },
		animate: { opacity: 1 },
		transition: {
			duration: timing.duration,
			delay: reduceMotion ? 0 : timing.delay,
		},
	} as const
}
