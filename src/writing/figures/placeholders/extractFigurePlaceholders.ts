import type { FigurePlaceholder } from '@/writing/figures/placeholders/FigurePlaceholder'
import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

/** Every figure a post's Markdown places, in order. */
export function extractFigurePlaceholders(
	markdown: string,
): FigurePlaceholder[] {
	return markdown.split('\n').flatMap((line) => {
		const match = matchFigureLine(line)
		return match ? [match] : []
	})
}
