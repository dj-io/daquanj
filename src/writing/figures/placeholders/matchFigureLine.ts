import type { FigurePlaceholder } from '@/writing/figures/placeholders/FigurePlaceholder'

const FIGURE_LINE =
	/^>\s*\[Figure:\s*(\S+)\s+[—–-]\s+([a-z0-9-]+):\s+([^\]]+)\]\s*$/

/** The figure a Markdown line places, if it's a figure line. */
export function matchFigureLine(line: string): FigurePlaceholder | undefined {
	const match = FIGURE_LINE.exec(line)
	if (!match) return undefined
	return { id: match[1], kind: match[2], title: match[3] }
}
