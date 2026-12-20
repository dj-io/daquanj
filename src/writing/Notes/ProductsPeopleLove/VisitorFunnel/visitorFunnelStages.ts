import type { PillarName } from '@/writing/Notes/ProductsPeopleLove/fourPillars'

type VisitorFunnelStage = { pillar: PillarName; reached: string; lost?: string }

export const VISITOR_FUNNEL_STAGES: {
	label: string
	people: number
	startPercent: number
	stages: VisitorFunnelStage[]
} = {
	label:
		'People flow left to right through Marketing, Branding, Product and ' +
		'Engine. At each pillar after Marketing, some of them leave.',
	people: 1000,
	startPercent: 80,
	stages: [
		{ pillar: 'Marketing', reached: 'see you' },
		{ pillar: 'Branding', reached: 'try it', lost: 'bounce' },
		{ pillar: 'Product', reached: 'keep it', lost: 'churn' },
		{ pillar: 'Engine', reached: 'stay', lost: 'leave' },
	],
}
