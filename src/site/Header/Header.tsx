'use client'

import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { Stack } from '@/ui/primitives/Stack'
import { INTRO_FADE } from '@/site/intro/introFade'
import { WRITING_PATH } from '@/site/writingPath'
import { Contact } from '@/site/Header/Contact/Contact'
import { Theme } from '@/site/Header/Theme/Theme'
import { useEffect, useState } from 'react'

// Writing pages mark where their content starts; the header slides away
// once that mark scrolls out of view.
const CONTENT_START_ID = 'blog-content-start'

/**
 * Whether the element with `sentinelId` has scrolled out through the top of
 * the viewport. Only watches while `enabled`, and starts fresh on each page.
 */
function useScrolledPastSentinel(
	sentinelId: string,
	enabled: boolean,
	pathname: string,
) {
	// The page it was scrolled past on, so a new page starts unscrolled.
	const [scrolledPastOn, setScrolledPastOn] = useState<string>()

	useEffect(() => {
		if (!enabled) return
		const sentinel = document.getElementById(sentinelId)
		if (!sentinel) return

		const observer = new IntersectionObserver(
			([entry]) => {
				const past =
					!entry.isIntersecting && entry.boundingClientRect.top < 0
				setScrolledPastOn(past ? pathname : undefined)
			},
			{ threshold: 0 },
		)
		observer.observe(sentinel)
		return () => observer.disconnect()
	}, [sentinelId, enabled, pathname])

	return enabled && scrolledPastOn === pathname
}

/** The top-left actions: contact and theme. Fades in after the intro. */
export function Header() {
	const pathname = usePathname()
	const reduceMotion = usePrefersReducedMotion()
	const onWriting = pathname.startsWith(WRITING_PATH)
	const hidden = useScrolledPastSentinel(CONTENT_START_ID, onWriting, pathname)
	const skipIntroDelay = reduceMotion || pathname !== '/'

	return (
		<motion.nav
			initial={reduceMotion ? false : { opacity: 0, y: 0 }}
			animate={hidden ? { opacity: 0, y: '-120%' } : { opacity: 1, y: 0 }}
			transition={{
				duration: hidden ? 0.3 : INTRO_FADE.duration,
				delay: hidden || skipIntroDelay ? 0 : INTRO_FADE.delay,
				ease: 'easeOut',
			}}
			// Slid away, it takes no clicks or focus.
			inert={hidden}
			className='fixed left-4 top-2 z-50'
		>
			<Stack align='center'>
				<Contact />
				<Theme className='-mt-2' />
			</Stack>
		</motion.nav>

	)
}
