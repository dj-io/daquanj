import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import { uniqueIds } from '@/writing/figures/cover/uniqueIds'
import { asString } from '@/writing/figures/spec/asString'

/**
 * The image a post shares as its social card: a '/cover' figure first, then
 * the first placed image, then any image.
 */
export function coverImageFromFigures(
	figureIds: string[],
	figures: BlogFigures,
) {
	const allIds = Object.keys(figures)
	const ordered = uniqueIds(
		allIds.filter((id) => id.endsWith('/cover')),
		figureIds,
		allIds,
	)

	for (const id of ordered) {
		const figure = figures[id]
		const src = figure?.kind === 'image' ? asString(figure.spec.src) : undefined
		if (src) {
			return { src, alt: asString(figure.spec.alt) ?? asString(figure.spec.title) }
		}
	}
	return undefined
}
