'use client'

import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'
import { HeroEmblem } from '@/home/Hero/HeroTitle/HeroEmblem/HeroEmblem'
import { HeroHeading } from '@/home/Hero/HeroTitle/HeroHeading/HeroHeading'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'

type HeroTitleProps = {
	introComplete: boolean
	/** Starts the rest of the hero in, as the avatar moves into place. */
	onSettling: () => void
	/** The project picked, if any, and its link in the row. */
	picked?: ProjectPick
	/** Unpicks it: a click on the avatar does what one on its link does. */
	onUnpick: () => void
}

/**
 * The avatar above the heading. With a project picked, the avatar looks
 * at it and the heading tells your part in it.
 */
export function HeroTitle({
	introComplete,
	onSettling,
	picked,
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
				onSettling={onSettling}
				onSettled={completeIntro}
				attend={picked?.element}
				onPress={picked && onUnpick}
			/>
			<HeroHeading visible={showContent} project={picked?.project} />
		</Stack>
	)
}
