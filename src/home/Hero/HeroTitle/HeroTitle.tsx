'use client'

import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'
import { HeroEmblem } from '@/home/Hero/HeroTitle/HeroEmblem/HeroEmblem'
import { HeroHeading } from '@/home/Hero/HeroTitle/HeroHeading/HeroHeading'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'
import type { Season } from '@/home/Hero/HeroTitle/HeroEmblem/emblemScene/season/currentSeason'

type HeroTitleProps = {
	introComplete: boolean
	season?: Season
	onSettling: () => void
	picked?: ProjectPick
	showingEmail: boolean
	onUnpick: () => void
}

export function HeroTitle({
	introComplete,
	season,
	onSettling,
	picked,
	showingEmail,
	onUnpick,
}: HeroTitleProps) {
	const reduceMotion = usePrefersReducedMotion()
	const { completeIntro } = useIntro()
	const showContent = introComplete || reduceMotion

	return (
		<Stack
			align='center'
			justify='center'
			textAlign='center'
			className='z-10 w-full max-w-4xl gap-18'
		>
			<HeroEmblem
				reduceMotion={reduceMotion}
				season={season}
				onSettling={onSettling}
				onSettled={completeIntro}
				gazeTarget={picked?.element}
				onPress={picked || showingEmail ? onUnpick : undefined}
			/>
			<HeroHeading
				visible={showContent}
				project={picked?.project}
				showingEmail={showingEmail}
			/>
		</Stack>
	)
}
