'use client'

import { useEffect, useRef, type MouseEvent } from 'react'
import { IconAnchor } from '@/ui/IconLink/IconAnchor'
import { RiseIn } from '@/ui/motion/RiseIn'
import { Stack } from '@/ui/primitives/Stack'
import { INTRO_FADE } from '@/site/intro/introFade'
import { PROJECT_ICON_MAP } from '@/home/ProjectRow/projectIconMap'
import { PROJECTS, type Project } from '@/home/ProjectRow/projects'
import type { ProjectPick } from '@/home/ProjectRow/ProjectPick'

type ProjectRowProps = {
	introComplete: boolean
	picked?: Project
	/** The project tapped or clicked, or none when it's tapped again. */
	onPick: (pick?: ProjectPick) => void
}

type ProjectName = keyof typeof PROJECT_ICON_MAP

// The project's name as a URL fragment: `per-scholas`.
function projectSlug(project: Project) {
	return project.name.toLowerCase().replaceAll(' ', '-')
}

function projectInHash() {
	const slug = decodeURIComponent(window.location.hash.slice(1))
	return PROJECTS.find((project) => projectSlug(project) === slug)
}

// Replaces the URL rather than adding to history: a pick isn't a new page,
// so Back still leaves.
function showInHash(project?: Project) {
	const { pathname, search } = window.location
	const hash = project ? `#${projectSlug(project)}` : ''
	const url = pathname + search + hash
	window.history.replaceState(window.history.state, '', url)
}

// Keeps the URL's `#` naming the project picked, so the URL is a link to
// it: one in the URL on arrival, or typed in later, is picked.
function useProjectHash(
	picked: Project | undefined,
	pickFromHash: (project?: Project) => void,
) {
	const latestPick = useRef(pickFromHash)
	useEffect(() => {
		latestPick.current = pickFromHash
	})

	useEffect(() => {
		const pickHashed = () => latestPick.current(projectInHash())
		if (projectInHash()) pickHashed()
		window.addEventListener('hashchange', pickHashed)
		return () => window.removeEventListener('hashchange', pickHashed)
	}, [])

	// Skips its first run, so a `#` it arrived with isn't cleared before
	// it's picked.
	const arrived = useRef(false)
	useEffect(() => {
		if (!arrived.current) {
			arrived.current = true
			return
		}
		showInHash(picked)
	}, [picked])
}

// A click meant for a new tab, a new window or a download, which the
// browser should handle.
function opensElsewhere(event: MouseEvent) {
	const { button, metaKey, ctrlKey, shiftKey, altKey } = event
	return button !== 0 || metaKey || ctrlKey || shiftKey || altKey
}

/**
 * The hero's row of projects as links to themselves on this page, a
 * column on phones, each in its brand's colour under the pointer. Tapping
 * one turns the hero to it, and tapping it again turns it back. The URL
 * names the project picked, so it can be shared; the project's own site
 * is linked from the statement the hero turns to.
 */
export function ProjectRow({ introComplete, picked, onPick }: ProjectRowProps) {
	const links = useRef(new Map<Project, HTMLElement>())
	const pickProject = (project?: Project) => {
		const element = project && links.current.get(project)
		onPick(project && element ? { project, element } : undefined)
	}
	useProjectHash(picked, pickProject)

	const onLinkClick = (project: Project) => (event: MouseEvent) => {
		if (opensElsewhere(event)) return
		event.preventDefault()
		pickProject(project === picked ? undefined : project)
	}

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
						href={`#${projectSlug(project)}`}
						handle={project.handle}
						current={project === picked}
						brand={project.info.brand}
						size='lg'
						icon={PROJECT_ICON_MAP[project.name as ProjectName]}
						onClick={onLinkClick(project)}
					/>
				))}
			</Stack>
		</RiseIn>
	)
}
