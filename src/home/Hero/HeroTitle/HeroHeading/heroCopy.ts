type HeroCopyLink = {
	label: string
	href: string
}

/** A heading whose `links` labels become links. A `\n` breaks the line. */
export type HeroCopy = {
	heading: string
	links: HeroCopyLink[]
}

/** The hero's heading: the work by kind, each kind linked to its proof. */
export const HERO_COPY: HeroCopy = {
	heading: 'Engineer.\nBuilding AI tools and products.',
	links: [
		{ label: 'tools', href: 'https://jac-dev.vercel.app' },
		{ label: 'products', href: 'https://gritai.app' },
	],
}
