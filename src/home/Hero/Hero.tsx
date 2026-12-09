'use client'

import { Stage } from '@/ui/layout/Stage'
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
		<Stage clip={isIntroComplete}>
			<Stack align='center' justify='center' textAlign='center'>
				<HeroTitle introComplete={introComplete} role={role} />
				<ProjectRow introComplete={introComplete} />
			</Stack>
		</Stage>

	)
}
