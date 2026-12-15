'use client'

import { motion } from 'motion/react'
import { riseInProps } from '@/ui/motion/riseInProps'
import { SerifDisplay } from '@/ui/typography/SerifDisplay'
import { INTRO_FADE } from '@/site/intro/introFade'
import { HERO_COPY } from '@/home/Hero/HeroTitle/HeroHeading/heroCopy'
import { LinkedCopy } from '@/home/Hero/HeroTitle/HeroHeading/LinkedCopy'

type HeroHeadingProps = {
	visible: boolean
	reduceMotion: boolean
}

/** The hero's heading, rising in after the avatar. */
export function HeroHeading({ visible, reduceMotion }: HeroHeadingProps) {
	return (
		<motion.div
			{...riseInProps(visible, reduceMotion, {
				duration: INTRO_FADE.duration,
				delay: 0.15,
			})}
		>
			<SerifDisplay>
				<LinkedCopy text={HERO_COPY.heading} links={HERO_COPY.links} />
			</SerifDisplay>
		</motion.div>

	)
}
