import type { BlogHeading } from '@/writing/headings/BlogHeading'
import { slugifyHeading } from '@/writing/headings/slugifyHeading'
import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

/**
 * A post's table of contents: its `##`/`###` headings, or, for a post with
 * no `##`, its pull quotes.
 */
export function extractHeadings(content: string): BlogHeading[] {
	const headings = extractMarkdownHeadings(content)
	if (headings.some((heading) => heading.level === 2)) return headings
	return extractQuoteHeadings(content)
}

function extractMarkdownHeadings(content: string): BlogHeading[] {
	return content.split('\n').flatMap((line) => {
		if (line.startsWith('> [Figure:') || line.startsWith('<BlogFigure')) {
			return []
		}
		const match = /^(#{2,3})\s+(.+)$/.exec(line)
		if (!match) return []

		const text = stripEmphasis(match[2])
		const level = match[1].length as 2 | 3
		return [{ id: slugifyHeading(text), text, level }]
	})
}

function extractQuoteHeadings(content: string): BlogHeading[] {
	return content.split('\n').flatMap((line) => {
		if (matchFigureLine(line) || /^>\s*\*\*/.test(line)) return []
		const quote = /^>\s+(.+)$/.exec(line)
		if (!quote) return []

		const text = stripEmphasis(quote[1])
		if (!text) return []
		return [{ id: slugifyHeading(text), text: headingLabel(text), level: 2 as const }]
	})
}

function stripEmphasis(text: string) {
	return text.replace(/[*_`]/g, '').trim()
}

// A quote's first sentence, cut to fit the table of contents.
function headingLabel(text: string) {
	const dot = text.indexOf('. ')
	const sentence = (dot === -1 ? text : text.slice(0, dot + 1)).trim()
	if (sentence.length <= 72) return sentence
	return `${sentence.slice(0, 69).trimEnd()}…`
}
