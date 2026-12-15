import { trackLinkClick } from '@/analytics/trackLinkClick'
import { BrandInk } from '@/ui/primitives/BrandInk'
import { DashedLink } from '@/ui/primitives/DashedLink'
import type { Project } from '@/home/ProjectRow/projects'

/**
 * The hero's statement told as your part in a project: your role, then a
 * line whose part in the brand's colour links to the project, or to where
 * the statement says, as the hero's own statement links to the work.
 */
export function HeroStatement({ project }: { project: Project }) {
	const { title, before, ink, after, href } = project.info.statement
	const url = href ?? project.url

	return (
		<>
			{`${title}.\n${before}`}
			<BrandInk brand={project.info.brand}>
				<DashedLink
					href={url}
					target='_blank'
					rel='noreferrer'
					onClick={() =>
						trackLinkClick({ name: project.name, url }, 'hero_statement')
					}
				>
					{ink}
				</DashedLink>
			</BrandInk>
			{after}
		</>
	)
}
