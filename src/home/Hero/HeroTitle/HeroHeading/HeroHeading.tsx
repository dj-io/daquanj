'use client'

import { RiseIn } from '@/ui/motion/RiseIn'
import { SwapStack } from '@/ui/motion/SwapStack'
import { SerifDisplay } from '@/ui/typography/SerifDisplay'
import { INTRO_FADE } from '@/site/intro/introFade'
import { PROJECTS, type Project } from '@/home/ProjectRow/projects'
import { HERO_COPY } from '@/home/Hero/HeroTitle/HeroHeading/heroCopy'
import { LinkedCopy } from '@/home/Hero/HeroTitle/HeroHeading/LinkedCopy'
import { HeroStatement } from '@/home/Hero/HeroTitle/HeroHeading/HeroStatement'

type HeroHeadingProps = {
	visible: boolean
	/** The project picked, whose statement it shows in place of yours. */
	project?: Project
}

const SELF = 'self'

// Yours first: it sets the heading's size, and the longer project
// statements run past it above and below without moving anything.
const STATEMENTS = [
	{
		key: SELF,
		node: <LinkedCopy text={HERO_COPY.heading} links={HERO_COPY.links} />,
	},
	...PROJECTS.map((project) => ({
		key: project.name,
		node: <HeroStatement project={project} />,
	})),
]

/**
 * The hero's heading, rising in after the avatar: your statement, or the
 * picked project's.
 */
export function HeroHeading({ visible, project }: HeroHeadingProps) {
	return (
		<RiseIn
			shown={visible}
			duration={INTRO_FADE.duration}
			delay={0.15}
			className='w-full'
		>
			<SerifDisplay>
				<SwapStack active={project?.name ?? SELF} items={STATEMENTS} />
			</SerifDisplay>
		</RiseIn>
	)
}
