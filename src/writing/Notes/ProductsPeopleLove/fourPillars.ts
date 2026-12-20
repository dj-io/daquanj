export const FOUR_PILLARS = [
	'Marketing',
	'Branding',
	'Product',
	'Engine',
] as const

export type PillarName = (typeof FOUR_PILLARS)[number]
