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
	/** The season the avatar is dressed for, if any. */
	season?: Season
	/** Starts the rest of the hero in, as the avatar moves into place. */
	onSettling: () => void
	/** The project picked, if any, and its link in the row. */
	picked?: ProjectPick
	/** Whether the heading is turned to the invitation to talk. */
	talking: boolean
	/** Back to your heading: a click on the avatar, once it's turned. */
	onUnpick: () => void
}

/**
 * The avatar above the heading. With a project picked, the avatar looks
 * at it and the heading tells your part in it.
 */
export function HeroTitle({
	introComplete,
	season,
	onSettling,
	picked,
	talking,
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
				attend={picked?.element}
				onPress={picked || talking ? onUnpick : undefined}
			/>
			<HeroHeading
				visible={showContent}
				project={picked?.project}
				talking={talking}
			/>
		</Stack>
	)
}
