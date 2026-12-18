'use client'

import { useCallback, useEffect, useState } from 'react'
import { Stage } from '@/ui/layout/Stage'
import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'
import { useHeroHash } from '@/home/Hero/useHeroHash'
import { HERO_EMAIL_COPY } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/heroEmailCopy'
import { HeroTitle } from '@/home/Hero/HeroTitle/HeroTitle'
import { ProjectRow } from '@/home/ProjectRow/ProjectRow'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroProps = {
	season?: Season
}

// With reduced motion it settles at once and marks the whole intro complete;
// back on the page after the intro, it's already settled.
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

// The medallion isn't a link, so this does what following a link to `#` would:
// removes the hash with a history entry and dispatches `hashchange`.
function showHeading() {
	if (!window.location.hash) return
	const { pathname, search } = window.location
	window.history.pushState(window.history.state, '', pathname + search)
	window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export function Hero({ season }: HeroProps) {
	const { isIntroComplete } = useIntro()
	const { settled, settle } = useIntroSequence()
	const [picked, setPicked] = useState<ProjectPick>()
	const showingEmail = useHeroHash() === HERO_EMAIL_COPY.slug

	return (
		<Stage clip={isIntroComplete}>
			<Stack align='center' justify='center' textAlign='center'>
				<HeroTitle
					introComplete={settled}
					season={season}
					onSettling={settle}
					picked={picked}
					showingEmail={showingEmail}
					onUnpick={showHeading}
				/>
				<ProjectRow introComplete={settled} onPick={setPicked} />
			</Stack>
		</Stage>
	)
}
