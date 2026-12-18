import type { FigureKind } from '@/writing/figures/model/figureKinds'

export type BlogCoverFigure = {
	id: string
	kind: FigureKind
	spec: Record<string, unknown>
}
