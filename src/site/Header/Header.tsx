'use client'

import { usePathname } from 'next/navigation'
import { FloatingNav } from '@/ui/layout/FloatingNav'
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

/**
 * The top-left actions: contact and theme. Fades in after the intro on the
 * home page, at once elsewhere, and slides away as a post is read.
 */
export function Header() {
	const pathname = usePathname()
	const onWriting = pathname.startsWith(WRITING_PATH)
	const stowed = useScrolledPastSentinel(CONTENT_START_ID, onWriting, pathname)

	return (
		<FloatingNav
			stowed={stowed}
			fadeInDelay={pathname === '/' ? INTRO_FADE.delay : 0}
			className='fixed left-4 top-2 z-50'
		>
			<Stack align='center'>
				<Contact />
				<Theme className='-mt-2' />
			</Stack>
		</FloatingNav>
	)
}
