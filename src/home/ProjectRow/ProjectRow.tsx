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
	onPick: (pick?: ProjectPick) => void
}

type ProjectName = keyof typeof PROJECT_ICON_MAP

function projectSlug(project: Project) {
	return project.name.toLowerCase().replaceAll(' ', '-')
}

// Each project is a plain `#` link the browser follows, so a pick can be shared
// and Back steps through picks.
export function ProjectRow({ introComplete, onPick }: ProjectRowProps) {
	const hash = useHeroHash()
	const picked = PROJECTS.find((project) => projectSlug(project) === hash)
	const links = useRef(new Map<Project, HTMLElement>())

	useEffect(() => {
		const element = picked && links.current.get(picked)
		onPick(picked && element ? { project: picked, element } : undefined)
	}, [picked, onPick])

	// A picked project's link returns to your heading.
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
