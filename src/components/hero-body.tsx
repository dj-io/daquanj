'use client'

import { INTRO_FADE_DURATION, PROJECT_LINKS } from '@/lib/constants'
import { SocialLinks } from './social-links'
import XformerlyTwitter from '@/app/svg/X'
// import NPM from '@/app/svg/Npm'
import Jac from '@/app/svg/Jac'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { timelineDomain } from '@/lib/project-dates'

const SOCIAL_ICON_MAP = {
	'Stratum Labs': XformerlyTwitter,
	'Grit': () => <Image src="/images/grit-icon-macOS-Dark-1x.png" alt="Grit" width={20} height={20} />,
	'Waterfield': () => (
		<Image
			src="/images/waterfield-icon.png"
			alt="Waterfield"
			width={16}
			height={16}
			className="rounded-sm"
		/>
	),
	'Per Scholas': () => (
		<Image
			src='/images/perscholas-icon.png'
			alt='Per Scholas'
			width={16}
			height={16}
			className='rounded-sm'
		/>
	),
	// 'FreightFi': () => <Image src="/images/FreightFi-logo.svg" alt="FreightFi" width={18} height={18} />,
	'JAC': () => <Jac className='w-4 h-4 md:w-5 md:h-5' />,
	// '@prose-motions/core': NPM,
}

// Static: only the dated projects feed the core timeline.
const PROJECT_DATES = PROJECT_LINKS.flatMap((link) =>
	link.info.dates ? [link.info.dates] : [],
)

interface HeroBodyProps {
	introComplete: boolean
}

export function HeroBody({ introComplete }: HeroBodyProps) {
	const shouldReduceMotion = useReducedMotion()
	const showContent = introComplete || shouldReduceMotion

	// The core timeline every card plots its span against. Built at render
	// (not in constants) so "today" stays current; it's a cheap reduce.
	const projectTimeline = timelineDomain(PROJECT_DATES)

	return (
		<motion.div
			initial={false}
			animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
			transition={{
				duration: INTRO_FADE_DURATION,
				delay: shouldReduceMotion ? 0 : 0.4,
				ease: 'easeOut',
			}}
			className='z-10 flex flex-col gap-10 items-center text-center justify-center mt-18 sm:mt-20'
		>
			<SocialLinks
				className='flex-wrap gap-x-20 text-lg'
				LINKS={PROJECT_LINKS}
				iconMap={SOCIAL_ICON_MAP}
				popover
				timeline={projectTimeline}
			/>
		</motion.div>
	)
}
