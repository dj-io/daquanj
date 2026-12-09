'use client'

import { trackLinkClick } from '@/analytics/trackLinkClick'
import { IconLink } from '@/ui/IconLink/IconLink'
import { PopoverPanel } from '@/ui/PopoverPanel/PopoverPanel'
import { Popover, PopoverTrigger } from '@/ui/shadcn/popover'
import type { TimelineDomain } from '@/home/ProjectRow/projectDates/TimelineDomain'
import { PROJECT_ICON_MAP } from '@/home/ProjectRow/projectIconMap'
import type { Project } from '@/home/ProjectRow/projects'
import { ProjectCard } from '@/home/ProjectRow/ProjectCard/ProjectCard'

type ProjectPopoverProps = {
	project: Project
	domain: TimelineDomain
}

/** A project's link; hovering it opens its card. */
export function ProjectPopover({ project, domain }: ProjectPopoverProps) {
	return (
		<Popover openOnHover hoverOpenDelay={400} hoverCloseDelay={200}>
			<PopoverTrigger asChild>
				<IconLink
					link={project}
					size='lg'
					icon={PROJECT_ICON_MAP[project.name as keyof typeof PROJECT_ICON_MAP]}
					onClick={() => trackLinkClick(project, 'hero_body')}
				/>
			</PopoverTrigger>
			<PopoverPanel label={project.name} side='bottom' align='center' sideOffset={10}>
				<ProjectCard project={project} domain={domain} />
			</PopoverPanel>

		</Popover>
	)
}
