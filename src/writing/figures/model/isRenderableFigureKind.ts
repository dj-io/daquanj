import { FIGURE_KINDS, type FigureKind } from '@/writing/figures/model/figureKinds'

/** Whether a kind from a post's JSON is one the site can draw. */
export function isRenderableFigureKind(value: string): value is FigureKind {
	return (FIGURE_KINDS as readonly string[]).includes(value)
}
