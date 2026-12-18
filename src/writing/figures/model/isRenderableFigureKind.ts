import { FIGURE_KINDS, type FigureKind } from '@/writing/figures/model/figureKinds'

export function isRenderableFigureKind(value: string): value is FigureKind {
	return (FIGURE_KINDS as readonly string[]).includes(value)
}
