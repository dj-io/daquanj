'use client'

import { trackLinkClick } from '@/analytics/trackLinkClick'
import { cn } from '@/ui/cn'
import { IconLink } from '@/ui/IconLink/IconLink'
import { SURFACE_STYLES } from '@/ui/primitives/surfaceStyles'
import { Popover, PopoverContent, PopoverTrigger } from '@/ui/shadcn/popover'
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
					icon={PROJECT_ICON_MAP[project.name as keyof typeof PROJECT_ICON_MAP]}
					onClick={() => trackLinkClick(project, 'hero_body')}
				/>
			</PopoverTrigger>
			<PopoverContent
				side='bottom'
				align='center'
				sideOffset={10}
				className={cn(SURFACE_STYLES, 'w-72 text-xs shadow-md')}
			>
				<ProjectCard project={project} domain={domain} />
			</PopoverContent>
		</Popover>
	)
}
