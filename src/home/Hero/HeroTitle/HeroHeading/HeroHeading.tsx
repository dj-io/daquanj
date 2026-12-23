'use client'

import { SwapStack } from '@/ui/motion/SwapStack'
import { Box } from '@/ui/primitives/Box'
import { SerifDisplay } from '@/ui/typography/SerifDisplay'
import { PROJECTS, type Project } from '@/home/ProjectRow/projects'
import { HERO_COPY } from '@/home/Hero/HeroTitle/HeroHeading/heroCopy'
import { LinkedCopy } from '@/home/Hero/HeroTitle/HeroHeading/LinkedCopy'
import { HeroStatement } from '@/home/Hero/HeroTitle/HeroHeading/HeroStatement'
import { HeroEmail } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/HeroEmail'

type HeroHeadingProps = {
	project?: Project
	showingEmail: boolean
}

const SELF = 'self'
const EMAIL = 'email'

const STATEMENTS = [
	{
		key: SELF,
		node: <LinkedCopy text={HERO_COPY.heading} links={HERO_COPY.links} />,
	},
	...PROJECTS.map((project) => ({
		key: project.name,
		node: <HeroStatement project={project} />,
	})),
	{ key: EMAIL, node: <HeroEmail /> },
]

export function HeroHeading({
	project,
	showingEmail,
}: HeroHeadingProps) {
	const active = showingEmail ? EMAIL : (project?.name ?? SELF)

	return (
		<Box className='w-full'>
			<SerifDisplay>
				<SwapStack active={active} items={STATEMENTS} />
			</SerifDisplay>
		</Box>
	)
}
