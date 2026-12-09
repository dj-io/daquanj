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

/** The hero's row of projects, fading in once the intro is done. */
export function ProjectRow({ introComplete }: { introComplete: boolean }) {
	const reduceMotion = usePrefersReducedMotion()
	const showContent = introComplete || reduceMotion
	// Built at render, not in data, so "today" stays current; a cheap reduce.
	const domain = projectTimelineDomain(PROJECT_DATES)

	return (
		<motion.div
			{...riseInProps(showContent, reduceMotion, { duration: INTRO_FADE.duration, delay: 0.4 })}
			className='z-10 mt-18 flex flex-col items-center justify-center gap-10 text-center sm:mt-20'
		>
			<Stack direction='row' justify='center' wrap className='gap-6 gap-x-20 text-lg'>
				{PROJECTS.map((project) => (
					<ProjectPopover key={project.name} project={project} domain={domain} />
				))}
			</Stack>
		</motion.div>
	)
}
