import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import { FIGURE_ID_PATTERN } from '@/writing/figures/model/figureIdPattern'
import { isRenderableFigureKind } from '@/writing/figures/model/isRenderableFigureKind'
import type { FigurePlaceholder } from '@/writing/figures/placeholders/FigurePlaceholder'

/**
 * Checks each placed figure exists in the post's JSON with the same kind.
 * Throws on the first one that doesn't.
 */
export function validateFigurePlaceholders(
	slug: string,
	placeholders: FigurePlaceholder[],
	figures: BlogFigures,
) {
	for (const { id, kind } of placeholders) {
		function fail(problem: string): never {
			throw new Error(`Post "${slug}" ${problem}`)
		}
		if (!FIGURE_ID_PATTERN.test(id)) fail(`figure "${id}" has an invalid id`)
		if (!isRenderableFigureKind(kind)) {
			fail(`figure "${id}" has unsupported kind "${kind}"`)
		}

		const figure = figures[id]
		if (!figure) fail(`references missing figure "${id}"`)
		if (figure.kind !== kind) {
			fail(
				`figure "${id}" kind mismatch: placeholder "${kind}" vs json "${figure.kind}"`,
			)
		}
	}
}
