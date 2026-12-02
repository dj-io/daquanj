import {
	Copy,
	HeroRole,
	ProjectLink,
	ProjectTimeline,
	SocialLink,
} from './types'
import { CheckCircleIcon } from 'lucide-react'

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
		name: 'Grit',
		url: 'https://gritai.app',
		handle: 'GRIT',
		info: {
            about: "The AI Research Agent",
			timelineIcon: CheckCircleIcon,
			timeline: 'Active' satisfies ProjectTimeline,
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
			timelineIcon: CheckCircleIcon,
			timeline: 'Completed' satisfies ProjectTimeline,
            role: "Software Engineer II",
            contributions: "Built a CRM-agnostic, multi-tenant integration layer for Salesforce, HubSpot, and Zendesk, plus agent notifications and custom client solutions.",
        }
	},
	{
		name: 'FreightFi',
		url: 'https://freightfi.app',
		handle: 'FREIGHTFI',
		info: {
            about: "AI Freight Reconciliation for Billing Teams & Brokers",
			timelineIcon: CheckCircleIcon,
            timeline: 'Completed' satisfies ProjectTimeline,
            role: "AI Consultant",
			contributions: "Translated founder's vision into an AI-first product roadmap, securing pilot deals & VC interest. Completed 6 weeks of product delivery support.",
        }
	},
	{
		name: '@prose-motions/core',
		url: 'https://www.npmjs.com/package/@prose-motions/core',
		handle: '@PROSE-MOTIONS/CORE',
		info: {
            about: "Vim keybindings extension for ProseMirror",
			timelineIcon: CheckCircleIcon,
			timeline: 'Sidelined' satisfies ProjectTimeline,
            role: "Maintainer",
            contributions: "Created drop-in Vim motions library for ProseMirror, addressing 2-year community request. Ongoing maintenance and support."
        }
	},
	// {
	// 	name: 'Stratum Labs',
	// 	url: 'https://stratumlabs.ai',
	// 	handle: 'STRATUM LABS',
	// 	info: {
	//         about: "AI Consulting Agency",
	//         timelineIcon: CheckCircleIcon,
	//         timeline: "Active",
	//         role: "Founder",
	//         contributions: "Customer discovery, product strategy, and full product delivery."
	//     }
	// },
]
