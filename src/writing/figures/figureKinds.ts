/** Every kind of figure a post can draw. */
export const FIGURE_KINDS = [
	'painting',
	'compass',
	'image',
	'chart',
	'table',
	'algorithm',
	'stat-grid',
] as const

/** One of the figure kinds. */
export type FigureKind = (typeof FIGURE_KINDS)[number]
