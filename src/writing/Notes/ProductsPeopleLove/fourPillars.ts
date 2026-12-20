export const FOUR_PILLARS = [
	'Marketing',
	'Branding',
	'Product',
	'Engine',
] as const

export type Pillar = (typeof FOUR_PILLARS)[number]
