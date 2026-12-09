'use client'

import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { useIntro } from '@/site/intro/useIntro'
import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'
import { HeroTitle } from '@/home/Hero/HeroTitle/HeroTitle'
import { ProjectRow } from '@/home/ProjectRow/ProjectRow'
import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

// How long the large avatar holds before it moves into place.
const AVATAR_HOLD_MS = 500

/**
 * Whether the hero's intro has started settling. With reduced motion it
 * settles at once and marks the whole intro complete.
 */
function useIntroSequence() {
	const reduceMotion = usePrefersReducedMotion()
	const { completeIntro } = useIntro()
	const [settling, setSettling] = useState(false)

	useEffect(() => {
		if (reduceMotion) {
			completeIntro()
			return
		}
		const timer = window.setTimeout(() => setSettling(true), AVATAR_HOLD_MS)
		return () => window.clearTimeout(timer)
	}, [completeIntro, reduceMotion])

	return settling || reduceMotion
}

/** The home page's hero: avatar, heading, then the project row. */
export function Hero({ role }: { role: HeroRole }) {
	const { isIntroComplete } = useIntro()
	const introComplete = useIntroSequence()

	return (
		<Box
			as='section'
			className={cn(
				'relative z-10 w-full',
				isIntroComplete ? 'overflow-hidden md:overflow-auto' : 'overflow-visible',
			)}
		>
			<Box className='mx-auto max-w-5xl space-y-12 px-4 pt-16 pb-10 sm:px-6 md:pt-36 md:pb-20 lg:px-8'>
				<Stack align='center' justify='center' className='text-center'>
					<HeroTitle introComplete={introComplete} role={role} />
					<ProjectRow introComplete={introComplete} />
				</Stack>
			</Box>
		</Box>
	)
}
