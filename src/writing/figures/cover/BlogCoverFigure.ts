import type { FigureKind } from '@/writing/figures/model/figureKinds'

/** The figure drawn on a post's card. */
export type BlogCoverFigure = {
	id: string
	kind: FigureKind
	spec: Record<string, unknown>
}
