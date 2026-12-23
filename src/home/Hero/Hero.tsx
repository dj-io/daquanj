'use client'

import { useState } from 'react'
import { Stage } from '@/ui/layout/Stage'
import { Stack } from '@/ui/primitives/Stack'
import { heroHash } from '@/home/Hero/heroHash'
import { useHeroHash } from '@/home/Hero/useHeroHash'
import { HERO_EMAIL_COPY } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/heroEmailCopy'
import { HeroTitle } from '@/home/Hero/HeroTitle/HeroTitle'
import { ProjectRow } from '@/home/ProjectRow/ProjectRow'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroProps = {
	season?: Season
}

export function Hero({ season }: HeroProps) {
	const [picked, setPicked] = useState<ProjectPick>()
	const showingEmail = useHeroHash() === HERO_EMAIL_COPY.slug

	return (
		<Stage>
			<Stack align='center' justify='center' textAlign='center'>
				<HeroTitle
					season={season}
					picked={picked}
					showingEmail={showingEmail}
					onUnpick={heroHash.clear}
				/>
				<ProjectRow onPick={setPicked} />
			</Stack>
		</Stage>
	)
}
