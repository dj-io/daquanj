'use client'

import { useEffect, useRef } from 'react'
import { IconAnchor } from '@/ui/IconLink/IconAnchor'
import { RiseIn } from '@/ui/motion/RiseIn'
import { Stack } from '@/ui/primitives/Stack'
import { INTRO_FADE } from '@/site/intro/introFade'
import { PROJECT_ICON_MAP } from '@/home/ProjectRow/projectIconMap'
import { PROJECTS, type Project } from '@/home/ProjectRow/projects'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'
import { useHeroHash } from '@/home/Hero/useHeroHash'

type ProjectRowProps = {
	introComplete: boolean
	/** The project the URL's `#` picks and its link, or none. */
	onPick: (pick?: ProjectPick) => void
}

type ProjectName = keyof typeof PROJECT_ICON_MAP

// The project's name as a URL fragment: `per-scholas`.
function projectSlug(project: Project) {
	return project.name.toLowerCase().replaceAll(' ', '-')
}

/**
 * The hero's row of projects as links to themselves on this page, a
 * column on phones, each in its brand's colour under the pointer. Each is
 * a plain `#` link the browser follows: to the project, turning the hero
 * to it, or, once picked, to `#`, turning it back; so a pick can be
 * shared, and Back steps through them. The project's own site is linked
 * from the statement the hero turns to.
 */
export function ProjectRow({ introComplete, onPick }: ProjectRowProps) {
	const hash = useHeroHash()
	const picked = PROJECTS.find((project) => projectSlug(project) === hash)
	const links = useRef(new Map<Project, HTMLElement>())

	useEffect(() => {
		const element = picked && links.current.get(picked)
		onPick(picked && element ? { project: picked, element } : undefined)
	}, [picked, onPick])

	// Picked, its link goes back to your heading.
	const hrefOf = (project: Project) =>
		project === picked ? '#' : (`#${projectSlug(project)}` as const)

	return (
		<RiseIn
			shown={introComplete}
			duration={INTRO_FADE.duration}
			delay={0.4}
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
					<IconAnchor
						key={project.name}
						ref={(element) => {
							if (element) links.current.set(project, element)
						}}
						href={hrefOf(project)}
						handle={project.handle}
						current={project === picked}
						brand={project.info.brand}
						size='lg'
						icon={PROJECT_ICON_MAP[project.name as ProjectName]}
					/>
				))}
			</Stack>
		</RiseIn>
	)
}
