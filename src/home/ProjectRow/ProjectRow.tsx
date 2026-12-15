'use client'

import { motion } from 'motion/react'
import { riseInProps } from '@/ui/motion/riseInProps'
import { Stack } from '@/ui/primitives/Stack'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { INTRO_FADE } from '@/site/intro/introFade'
import { projectTimelineDomain } from '@/home/ProjectRow/projectDates/projectTimelineDomain'
import { PROJECTS } from '@/home/ProjectRow/projects'
import { ProjectPopover } from '@/home/ProjectRow/ProjectPopover'

const PROJECT_DATES = PROJECTS.map((project) => project.info.dates)

/**
 * The hero's row of projects, a column on phones, fading in once the
 * intro is done.
 */
export function ProjectRow({ introComplete }: { introComplete: boolean }) {
	const reduceMotion = usePrefersReducedMotion()
	const showContent = introComplete || reduceMotion
	// Built at render, not in data, so "today" stays current; a cheap reduce.
	const domain = projectTimelineDomain(PROJECT_DATES)

	return (
		<motion.div
			{...riseInProps(showContent, reduceMotion, {
				duration: INTRO_FADE.duration,
				delay: 0.4,
			})}
			className='z-10 mt-18 sm:mt-20'
		>
			<Stack
				direction='columnThenRow'
				align='center'
				justify='center'
				wrap
				className='gap-5 md:gap-x-20 md:gap-y-6'
			>

				{PROJECTS.map((project) => (
					<ProjectPopover
						key={project.name}
						project={project}
						domain={domain}
					/>
				))}
			</Stack>
		</motion.div>
	)
}
