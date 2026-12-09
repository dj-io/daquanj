import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

const WORDS_PER_MINUTE = 220

/** A post's word count and minutes to read, figure lines left out. */
export function readingStats(content: string) {
	const wordCount = content
		.split('\n')
		.filter((line) => !matchFigureLine(line))
		.join('\n')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length

	return {
		wordCount,
		readingTime: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
	}
}
