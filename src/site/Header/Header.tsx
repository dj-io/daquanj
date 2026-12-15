'use client'

import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { Stack } from '@/ui/primitives/Stack'
import { INTRO_FADE } from '@/site/intro/introFade'
import { useIntroOver } from '@/site/intro/useIntroOver'
import { WRITING_PATH } from '@/site/writingPath'
import { LetsTalk } from '@/site/Header/LetsTalk/LetsTalk'
import { Theme } from '@/site/Header/Theme/Theme'
import { useEffect, useState } from 'react'

// Writing pages mark where their content starts; the header slides away
// once that mark scrolls out of view.
const CONTENT_START_ID = 'blog-content-start'
const WAITING = { opacity: 0, y: 0 }
const SHOWN = { opacity: 1, y: 0 }
const SLID_AWAY = { opacity: 0, y: '-120%' }
const SLIDE_SECONDS = 0.3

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

/**
 * The top-left actions: contact and theme. Fades in once the intro is
 * over; on writing pages, slides away as the content scrolls up.
 */
export function Header() {
	const pathname = usePathname()
	const reduceMotion = usePrefersReducedMotion()
	const onWriting = pathname.startsWith(WRITING_PATH)
	const hidden = useScrolledPastSentinel(CONTENT_START_ID, onWriting, pathname)
	const shown = useIntroOver() && !hidden

	return (
		<motion.nav
			initial={reduceMotion ? false : WAITING}
			animate={hidden ? SLID_AWAY : shown ? SHOWN : WAITING}
			transition={{
				duration: hidden ? SLIDE_SECONDS : INTRO_FADE.duration,
				ease: 'easeOut',
			}}
			inert={!shown}
			className='fixed left-4 top-2 z-50'
		>
			<Stack align='center'>
				<LetsTalk />
				<Theme className='-mt-2' />
			</Stack>
		</motion.nav>

	)
}
