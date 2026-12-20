import type { PillarName } from '@/writing/Notes/ProductsPeopleLove/fourPillars'

type PillarRoofStep = { weak?: PillarName; caption: string }

export const PILLAR_ROOF_STEPS: { label: string; steps: PillarRoofStep[] } = {
	label:
		'Four pillars, Marketing, Branding, Product and Engine, hold up one ' +
		'roof. When one is shorter, the roof sags over it.',
	steps: [
		{ caption: 'All four equally good: the roof sits level.' },
		{ weak: 'Marketing', caption: 'Weak marketing: fewer eyes on your brand.' },
		{
			weak: 'Branding',
			caption: 'Weak branding: people bounce before they try your product.',
		},
		{ weak: 'Product', caption: 'Weak product: quick churn.' },
		{
			weak: 'Engine',
			caption: 'Weak engine: the one pillar everyone starts talking about.',
		},
	],
}
