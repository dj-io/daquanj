import type { FigurePlaceholder } from '@/writing/figures/placeholders/FigurePlaceholder'
import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

export function extractFigurePlaceholders(
	markdown: string,
): FigurePlaceholder[] {
	return markdown.split('\n').flatMap((line) => {
		const match = matchFigureLine(line)
		return match ? [match] : []
	})
}
