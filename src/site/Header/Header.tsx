'use client'

import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { cn } from '@/ui/cn'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { INTRO_FADE } from '@/site/intro/introFade'
import { WRITING_PATH } from '@/site/writingPath'
import { ContactDialog } from '@/site/Header/ContactDialog/ContactDialog'
import { HeaderAction } from '@/site/Header/HeaderAction'
import { HEADER_COPY } from '@/site/Header/headerCopy'
import { useTheme } from 'next-themes'
import { captureEvent } from '@/analytics/captureEvent'
import { useEffect, useState } from 'react'

// Writing pages mark where their content starts; the header slides away
// once that mark scrolls out of view.
const CONTENT_START_ID = 'blog-content-start'

/** The top-left actions: contact and theme. Fades in after the intro. */
export function Header() {
	const pathname = usePathname()
	const reduceMotion = usePrefersReducedMotion()
	const toggleTheme = useThemeToggle()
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
			className={cn(
				'fixed left-4 top-2 z-50 flex flex-col items-center bg-transparent',
				hidden && 'pointer-events-none',
			)}
		>
			<ContactDialog>
				<HeaderAction label={HEADER_COPY.contact} swatch='bg-apollo' />
			</ContactDialog>
			<HeaderAction
				label={HEADER_COPY.theme}
				swatch='bg-black dark:bg-white'
				className='-mt-2'
				onClick={toggleTheme}
			/>
		</motion.nav>
	)
}

/** Flips between light and dark, and records the switch. */
function useThemeToggle() {
	const { setTheme, resolvedTheme } = useTheme()

	return () => {
		const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
		setTheme(nextTheme)
		captureEvent('toggle_theme', { from: resolvedTheme, to: nextTheme })
	}
}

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
