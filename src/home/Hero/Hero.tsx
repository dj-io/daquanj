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
	/** The season the avatar dresses for, if any. */
	season?: Season
}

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

// Back to your heading, from the medallion, which isn't a link: it takes
// the `#` off the URL, adding a history entry as a link to `#` would, and
// says so, as the browser does when it follows one.
function showHeading() {
	if (!window.location.hash) return
	const { pathname, search } = window.location
	window.history.pushState(window.history.state, '', pathname + search)
	window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/**
 * The home page's hero: avatar, heading, then the projects. What it shows
 * is the URL's `#`: a project picked turns the heading to your part in it
 * and the avatar to look at it; `#contact` turns it to your email. The
 * avatar dresses for `season`, if there is one.
 */
export function Hero({ season }: HeroProps) {
	const { isIntroComplete } = useIntro()
	const { settled, settle } = useIntroSequence()
	const [picked, setPicked] = useState<ProjectPick>()
	const talking = useHeroHash() === HERO_EMAIL_COPY.slug

	return (
		<Stage clip={isIntroComplete}>
			<Stack align='center' justify='center' textAlign='center'>
				<HeroTitle
					introComplete={settled}
					season={season}
					onSettling={settle}
					picked={picked}
					talking={talking}
					onUnpick={showHeading}
				/>
				<ProjectRow introComplete={settled} onPick={setPicked} />
			</Stack>
		</Stage>
	)
}
