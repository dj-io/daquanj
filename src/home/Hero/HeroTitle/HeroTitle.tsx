'use client'

import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'
import { HeroEmblem } from '@/home/Hero/HeroTitle/HeroEmblem/HeroEmblem'
import { HeroHeading } from '@/home/Hero/HeroTitle/HeroHeading/HeroHeading'

type HeroTitleProps = {
	introComplete: boolean
	/** Starts the rest of the hero in, as the avatar moves into place. */
	onSettling: () => void
}

/** The avatar above the heading. */
export function HeroTitle({
	introComplete,
	onSettling,
}: HeroTitleProps) {
	const reduceMotion = usePrefersReducedMotion()
	const { completeIntro } = useIntro()
	const showContent = introComplete || reduceMotion

	return (
		<Stack
			align='center'
			justify='center'
			textAlign='center'
			className='z-10 max-w-3xl gap-18'
		>

			<HeroEmblem
				reduceMotion={reduceMotion}
				onSettling={onSettling}
				onSettled={completeIntro}
			/>
			<HeroHeading visible={showContent} reduceMotion={reduceMotion} />
		</Stack>
	)
}
