'use client'

import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'
import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'
import { HERO_COPY } from '@/home/Hero/heroCopy'
import { HeroAvatar } from '@/home/Hero/HeroTitle/HeroAvatar'
import { HeroHeading } from '@/home/Hero/HeroTitle/HeroHeading'

type HeroTitleProps = {
	introComplete: boolean
	role: HeroRole
}

/** The avatar above the heading for this role. */
export function HeroTitle({ introComplete, role }: HeroTitleProps) {
	const reduceMotion = usePrefersReducedMotion()
	const { completeIntro } = useIntro()
	const showContent = introComplete || reduceMotion

	return (
		<Stack align='center' justify='center' textAlign='center' className='z-10 max-w-3xl gap-18'>

			<HeroAvatar
				settled={showContent}
				reduceMotion={reduceMotion}
				onSettled={() => {
					if (introComplete) completeIntro()
				}}
			/>
			<HeroHeading copy={HERO_COPY[role]} visible={showContent} reduceMotion={reduceMotion} />
		</Stack>
	)
}
