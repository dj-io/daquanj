import type { NavLink } from '@/ui/IconLink/NavLink'
import { WRITING_PATH } from '@/site/writingPath'

/** The links in the footer, left to right. */
export const SOCIAL_LINKS: NavLink[] = [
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
