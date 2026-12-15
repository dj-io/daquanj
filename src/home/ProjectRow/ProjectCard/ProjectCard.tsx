import { Box } from '@/ui/primitives/Box'
import type { TimelineDomain } from '@/home/ProjectRow/projectDates/TimelineDomain'
import type { Project } from '@/home/ProjectRow/projects'
import { ProjectCardHeader } from '@/home/ProjectRow/ProjectCard/ProjectCardHeader'
import { ProjectDetail } from '@/home/ProjectRow/ProjectCard/ProjectDetail'
import { ProjectTimeline } from '@/home/ProjectRow/ProjectCard/ProjectTimeline'

type ProjectCardProps = {
	project: Project
	domain: TimelineDomain
}

/** The hover card for a project: what it is, when, the role, the work. */
export function ProjectCard({ project, domain }: ProjectCardProps) {
	const { info } = project

	return (
		<Box className='space-y-2'>
			<ProjectCardHeader name={project.name} about={info.about} />
			<ProjectTimeline dates={info.dates} domain={domain} />
			<ProjectDetail label='Role'>{info.role}</ProjectDetail>
			<ProjectDetail label='Work'>{info.contributions}</ProjectDetail>
		</Box>
	)
}
