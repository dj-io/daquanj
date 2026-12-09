import {
	Copy,
	HeroRole,
	ProjectLink,
	SocialLink,
} from './types'

export const INTRO_FADE_DURATION = 0.45
export const INTRO_FADE_DELAY = 1.7
export const CAREER_START_YEAR = 2021
export const YOE_GAP_YEARS = 1

export const DEFAULT_HERO_ROLE: HeroRole = 'home'
export const WRITING_PATH = '/writing'

const GRIT_LINK = {
	label: 'Grit',
	href: 'https://gritai.app/changelog',
}

const XCELERATE_LINK = {
	label: 'Xcelerate',
	href: 'https://waterfieldtech.com/solutions/xcelerate/',
}

export const COPY: Record<HeroRole, Copy> = {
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

export function resolveHeroRole(
	value: string | string[] | undefined,
): HeroRole {
	const role = Array.isArray(value) ? value[0] : value
	if (role === 'ai' || role === 'pe' || role === 'home') return role
	return DEFAULT_HERO_ROLE
}

// Social links
export const SOCIAL_LINKS: SocialLink[] = [
	{
		name: 'LinkedIn',
		url: 'https://www.linkedin.com/in/daquanj/',
		handle: 'IN/DAQUANJ',
	},
	{
		name: 'GitHub',
		url: 'https://github.com/dj-io',
		handle: '@DJ-IO',
	},
	{
		name: 'Writing',
		url: WRITING_PATH,
		handle: 'WRITING',
		internal: true,
	},
	{
		name: 'X',
		url: 'https://x.com/djdoesproduct',
		handle: '@DJDOESPRODUCT',
	},
]

// Project links
export const PROJECT_LINKS: ProjectLink[] = [
	{
		name: 'JAC',
		url: 'https://jac-dev.vercel.app',
		handle: 'JAC',
		info: {
            about: "A lightweight AI Agent SDK",
			dates: { start: '2026-11' },
            role: "Founder",
            contributions: "Extracted the agent harness powering Grit into its own standalone Python library, with TypeScript in preview. Responsible for API design, the streaming event model, and the client tool bridge."
        }
	},
	{
		name: 'Grit',
		url: 'https://gritai.app',
		handle: 'GRIT',
		info: {
            about: "The AI Research Agent",
			dates: { start: '2025-09' },
            role: "Founder",
            contributions: "0→1 product strategy, customer discovery, fundraising, and full product delivery."
        }
	},
	{
		name: 'Waterfield',
		url: 'https://waterfieldtech.com/solutions/xcelerate/',
		handle: 'WTI',
		info: {
            about: "Xcelerate — CCaaS on Twilio Flex",
			dates: { start: '2021-08', end: '2024-11' },
            role: "Software Engineer II",
            contributions: "Built a CRM-agnostic, multi-tenant integration layer for Salesforce, HubSpot, and Zendesk, plus agent notifications and custom client solutions.",
        }
	},
	{
		name: 'Per Scholas',
		url: 'https://perscholas.org',
		handle: 'PER SCHOLAS',
		info: {
            about: "Tech training nonprofit",
			dates: { start: '2020-12', end: '2021-08' },
            role: "Instructional Associate",
            contributions: "Supported 30+ students through DSA, OOP, and software architecture, with twice-weekly office hours for one-on-one help on concepts and assignments.",
        }
	},
]
