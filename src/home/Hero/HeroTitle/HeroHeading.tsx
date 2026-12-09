'use client'

import { motion } from 'motion/react'
import { riseInProps } from '@/ui/motion/riseInProps'
import { Text } from '@/ui/primitives/Text'
import { SerifDisplay } from '@/ui/typography/SerifDisplay'
import { INTRO_FADE } from '@/site/intro/introFade'
import type { HeroCopy } from '@/home/Hero/heroCopy'
import { LinkedCopy } from '@/home/Hero/HeroTitle/LinkedCopy'

type HeroHeadingProps = {
	copy: HeroCopy
	visible: boolean
	reduceMotion: boolean
}

/** The heading line, then the muted body, rising in after the avatar. */
export function HeroHeading({ copy, visible, reduceMotion }: HeroHeadingProps) {
	return (
		<motion.div
			{...riseInProps(visible, reduceMotion, { duration: INTRO_FADE.duration, delay: 0.15 })}
		>
			<SerifDisplay>
				{copy.heading}{' '}
				<Text tone='muted'>
					<LinkedCopy copy={copy} />
				</Text>
			</SerifDisplay>
		</motion.div>

	)
}
