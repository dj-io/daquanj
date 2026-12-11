'use client'

import { Stage } from '@/ui/layout/Stage'
import { Stack } from '@/ui/primitives/Stack'

import { useIntro } from '@/site/intro/useIntro'
import { HeroTitle } from '@/home/Hero/HeroTitle/HeroTitle'
import { ProjectRow } from '@/home/ProjectRow/ProjectRow'
import { useCallback, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

/**
 * Whether the hero's intro has started settling, and how to start it: the
 * avatar starts it as it moves into place. With reduced motion it settles
 * at once and marks the whole intro complete; back on the page after the
 * intro, it's already settled.
 */
function useIntroSequence() {
	const reduceMotion = usePrefersReducedMotion()
	const { isIntroComplete, completeIntro } = useIntro()
	const [settling, setSettling] = useState(false)
	const settle = useCallback(() => setSettling(true), [])

	useEffect(() => {
		if (reduceMotion) completeIntro()
	}, [completeIntro, reduceMotion])

	return { settled: settling || reduceMotion || isIntroComplete, settle }
}

/** The home page's hero: avatar, heading, then the project row. */
export function Hero() {
	const { isIntroComplete } = useIntro()
	const { settled, settle } = useIntroSequence()

	return (
		<Stage clip={isIntroComplete}>
			<Stack align='center' justify='center' textAlign='center'>
				<HeroTitle
					introComplete={settled}
					onSettling={settle}
				/>
				<ProjectRow introComplete={settled} />
			</Stack>
		</Stage>

	)
}
