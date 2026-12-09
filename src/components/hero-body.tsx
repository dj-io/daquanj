'use client'

import { INTRO_FADE_DURATION, PROJECT_LINKS } from '@/lib/constants'
import { SocialLinks } from './social-links'
import Jac from '@/app/svg/Jac'
import Image from 'next/image'
import { motion } from 'motion/react'
import { timelineDomain } from '@/lib/project-dates'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'

const PROJECT_ICON_MAP = {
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
	'JAC': () => <Jac className='w-4 h-4 md:w-5 md:h-5' />,
}

const PROJECT_DATES = PROJECT_LINKS.map((link) => link.info.dates)

interface HeroBodyProps {
	introComplete: boolean
}

export function HeroBody({ introComplete }: HeroBodyProps) {
	const shouldReduceMotion = usePrefersReducedMotion()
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
				iconMap={PROJECT_ICON_MAP}
				popover
				timeline={projectTimeline}
			/>
		</motion.div>
	)
}
