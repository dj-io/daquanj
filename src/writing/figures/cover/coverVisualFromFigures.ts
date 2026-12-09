import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import type { BlogCoverFigure } from '@/writing/figures/cover/BlogCoverFigure'
import { uniqueIds } from '@/writing/figures/cover/uniqueIds'
import { asString } from '@/writing/figures/spec/asString'

/**
 * The figure drawn on a post's card: the first placed painting, else a
 * '/cover' figure, else the first painting or image.
 */
export function coverVisualFromFigures(
	figureIds: string[],
	figures: BlogFigures,
): BlogCoverFigure | undefined {
	const allIds = Object.keys(figures)
	const ordered = uniqueIds(
		figureIds.filter((id) => figures[id]?.kind === 'painting'),
		allIds.filter((id) => id.endsWith('/cover')),
		figureIds,
		allIds,
	)

	for (const id of ordered) {
		const figure = figures[id]
		if (figure?.kind === 'painting') {
			return { id, kind: 'painting', spec: figure.spec }
		}
		if (figure?.kind === 'image' && asString(figure.spec.src)) {
			return { id, kind: 'image', spec: figure.spec }
		}
	}
	return undefined
}
