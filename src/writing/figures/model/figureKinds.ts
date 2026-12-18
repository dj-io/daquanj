export const FIGURE_KINDS = [
	'painting',
	'compass',
	'image',
	'chart',
	'table',
	'algorithm',
	'stat-grid',
] as const

export type FigureKind = (typeof FIGURE_KINDS)[number]
