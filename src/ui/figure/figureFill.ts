import { FIGURE_INK, type FigureInk } from '@/ui/figure/figureInk'

export function figureFill(ink: FigureInk) {
	const { color, opacity } = FIGURE_INK[ink]
	return { fill: color, fillOpacity: opacity }
}
