import type { HeroRole } from '@/home/Hero/heroRole/HeroRole'

type HeroCopyLink = {
	label: string
	href: string
}

/** A heading, then a body whose `bodyLinks` labels become links. */
export type HeroCopy = {
	heading: string
	body: string
	bodyLinks?: HeroCopyLink[]
}

const GRIT_LINK = {
	label: 'Grit',
	href: 'https://gritai.app/changelog',
}

const XCELERATE_LINK = {
	label: 'Xcelerate',
	href: 'https://waterfieldtech.com/solutions/xcelerate/',
}

/** The hero's heading and body, by role. */
export const HERO_COPY: Record<HeroRole, HeroCopy> = {
	home: {
		heading: 'Software Engineer with experience building AI products, as well as shipping enterprise software in startup environments. ',
		body: 'I\'m currently working on Grit, an AI research agent I built from the ground up. Previously I worked with customers to shape and ship Xcelerate, Waterfield\'s CCaaS product on Twilio Flex.',
		bodyLinks: [GRIT_LINK, XCELERATE_LINK],
	},
	ai: {
		heading: 'AI Engineer with experience taking AI-powered systems from idea to production. ',
		body: 'I\'m currently working on Grit, an AI research agent built from the ground up with tool calling, and agentic retrieval. Previously I worked with customers to shape and ship Xcelerate, Waterfield\'s CCaaS product on Twilio Flex.',
		bodyLinks: [GRIT_LINK, XCELERATE_LINK],
	},
	pe: {
		heading: 'Product Engineer with 0 → 1 experience turning customer problems into shippable software. ',
		body: 'I\'m currently working on Grit, deciding what to build, designing how it works, and shipping. Previously I worked with customers to shape and ship Xcelerate, Waterfield\'s CCaaS product on Twilio Flex.',
		bodyLinks: [GRIT_LINK, XCELERATE_LINK],
	},
}
