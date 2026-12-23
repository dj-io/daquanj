'use client'

import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { Stack } from '@/ui/primitives/Stack'
import { WRITING_PATH } from '@/site/writingPath'
import { LetsTalk } from '@/site/Header/LetsTalk/LetsTalk'
import { Theme } from '@/site/Header/Theme/Theme'
import { useEffect, useState } from 'react'

const CONTENT_START_ID = 'blog-content-start'
const SHOWN = { opacity: 1, y: 0 }
const SLID_AWAY = { opacity: 0, y: '-120%' }
const SLIDE_SECONDS = 0.3
const RETURN_SECONDS = 0.45

function useScrolledPastSentinel(
	sentinelId: string,
	enabled: boolean,
	pathname: string,
) {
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

export function Header() {
	const pathname = usePathname()
	const onWriting = pathname.startsWith(WRITING_PATH)
	const hidden = useScrolledPastSentinel(CONTENT_START_ID, onWriting, pathname)

	return (
		<motion.nav
			initial={false}
			animate={hidden ? SLID_AWAY : SHOWN}
			transition={{
				duration: hidden ? SLIDE_SECONDS : RETURN_SECONDS,
				ease: 'easeOut',
			}}
			inert={hidden}
			className='fixed left-4 top-2 z-50'
		>
			<Stack align='center'>
				<LetsTalk />
				<Theme className='-mt-2' />
			</Stack>
		</motion.nav>

	)
}
