'use client'

import { RiseIn } from '@/ui/motion/RiseIn'
import { SwapStack } from '@/ui/motion/SwapStack'
import { SerifDisplay } from '@/ui/typography/SerifDisplay'
import { INTRO_FADE } from '@/site/intro/introFade'
import { PROJECTS, type Project } from '@/home/ProjectRow/projects'
import { HERO_COPY } from '@/home/Hero/HeroTitle/HeroHeading/heroCopy'
import { LinkedCopy } from '@/home/Hero/HeroTitle/HeroHeading/LinkedCopy'
import { HeroStatement } from '@/home/Hero/HeroTitle/HeroHeading/HeroStatement'
import { HeroEmail } from '@/home/Hero/HeroTitle/HeroHeading/HeroEmail/HeroEmail'

type HeroHeadingProps = {
	visible: boolean
	project?: Project
	showingEmail: boolean
}

const SELF = 'self'
const EMAIL = 'email'

// Yours first: it sets the heading's size, and longer statements run past it
// above and below without moving anything.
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
	visible,
	project,
	showingEmail,
}: HeroHeadingProps) {
	const active = showingEmail ? EMAIL : (project?.name ?? SELF)

	return (
		<RiseIn
			shown={visible}
			duration={INTRO_FADE.duration}
			delay={0.15}
			className='w-full'
		>
			<SerifDisplay>
				<SwapStack active={active} items={STATEMENTS} />
			</SerifDisplay>
		</RiseIn>
	)
}
