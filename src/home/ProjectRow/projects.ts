import type { NavLink } from '@/ui/IconLink/NavLink'
import type { ProjectDates } from '@/home/ProjectRow/projectDates/ProjectDates'

/** A project in the row, and what its hover card says about it. */
export type Project = NavLink & {
	info: {
		about: string
		dates: ProjectDates
		role: string
		contributions: string
	}
}

/** The work in the hero's project row, left to right. */
export const PROJECTS: Project[] = [
	{
		name: 'JAC',
		url: 'https://jac-dev.vercel.app',
		handle: 'JAC',
		info: {
			about: "A lightweight AI Agent SDK",
			dates: { start: '2026-11' },
			role: "Creator & Product Engineer",
			contributions: "Extracted the agent harness powering Grit into its own standalone Python library, with TypeScript in preview. Responsible for API design across both SDKs, the error model, usage and cost tracking, typed streaming events, and the docs."
		}
	},
	{
		name: 'Grit',
		url: 'https://gritai.app',
		handle: 'GRIT',
		info: {
			about: "The AI Research Agent",
			dates: { start: '2025-09' },
			role: "Creator & Product Engineer",
			contributions: "0→1 product strategy, customer discovery, and full product delivery."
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
			about: "Immersive Technical Training & Workforce Development",
			dates: { start: '2020-12', end: '2021-08' },
			role: "Instructional Associate",
			contributions: "Supported 30+ students through DSA, OOP, and software architecture, with twice-weekly office hours for one-on-one help on concepts and assignments.",
		}
	},
]
