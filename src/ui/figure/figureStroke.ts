import { FIGURE_INK, type FigureInk } from '@/ui/figure/figureInk'

export function figureStroke(ink: FigureInk) {
	const { color, opacity } = FIGURE_INK[ink]
	return { stroke: color, strokeOpacity: opacity }
}
