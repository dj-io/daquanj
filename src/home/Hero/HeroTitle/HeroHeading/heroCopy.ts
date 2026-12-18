type HeroCopyLink = {
	label: string
	href: string
}

// A `\n` in `text` breaks the line.
export type HeroCopy = {
	heading: string
	links: HeroCopyLink[]
}

export const HERO_COPY: HeroCopy = {
	heading: 'Engineer.\nBuilding AI tools and products.',
	links: [
		{ label: 'tools', href: 'https://jac-dev.vercel.app' },
		{ label: 'products', href: 'https://gritai.app' },
	],
}
