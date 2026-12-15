import type { BrandColors } from '@/ui/brandColors'
import type { NavLink } from '@/ui/IconLink/NavLink'

/** A project in the row, and how the hero tells it when it's picked. */
export type Project = NavLink & {
	info: {
		brand: BrandColors
		/**
		 * The hero's statement told as your part in it: your role, then a
		 * line with `ink` in the brand's colour between `before` and
		 * `after`, linking to `href` or else the project's site.
		 */
		statement: {
			title: string
			before: string
			ink: string
			after: string
			href?: string
		}
	}
}

/** The work in the hero's project row, left to right. */
export const PROJECTS: Project[] = [
	{
		name: 'JAC',
		url: 'https://jac-dev.vercel.app',
		handle: 'JAC',
		info: {
			brand: { light: '#4d7a52', dark: '#8fb08f' },
			statement: {
				title: 'AI Engineer',
				before: 'I built a lightweight ',
				ink: 'AI agent SDK',
				after: '. The agent I built to power Grit, as a standalone Python library.',
			},
		},
	},
	{
		name: 'Grit',
		url: 'https://gritai.app',
		handle: 'GRIT',
		info: {
			brand: { light: '#713313', dark: 'var(--grit)' },
			statement: {
				title: 'Full-Stack Engineer',
				before: 'I built ',
				ink: 'Grit',
				after:
					', an AI research agent for the desktop. Start with a question, end with a reproducible artifact.',
				href: 'https://gritai.app/changelog',
			},
		},
	},
	{
		name: 'Waterfield',
		url: 'https://waterfieldtech.com/solutions/xcelerate/',
		handle: 'WTI',
		info: {
			brand: { light: '#0b5f9e', dark: '#4ea3e6' },
			statement: {
				title: 'Software Engineer II',
				before: 'I worked on ',
				ink: 'Xcelerate',
				after:
					"'s core product team. I was also forward-deployed with clients to scope and ship custom integrations.",
			},
		},
	},
	{
		name: 'Per Scholas',
		url: 'https://perscholas.org',
		handle: 'PER SCHOLAS',
		info: {
			brand: { light: '#5f7012', dark: '#dcef6a' },
			statement: {
				title: 'Instructional Assistant',
				before: 'I helped 30+ ',
				ink: 'Per Scholas',
				after:
					' students learn topics such as DSA, OOP, REST APIs, and Software Architecture.',
			},
		},
	},
]
