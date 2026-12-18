import GithubSlugger, { slug } from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import type { BlogHeading } from '@/writing/headings/BlogHeading'
import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

const markdown = unified().use(remarkParse).use(remarkGfm)

export function extractHeadings(content: string): BlogHeading[] {
	const headings = extractMarkdownHeadings(content)
	if (headings.some((heading) => heading.level === 2)) return headings
	return extractQuoteHeadings(content)
}

// Slugs every heading in page order, as rehype-slug does, so repeated headings
// get the page's `-1` ids.
function extractMarkdownHeadings(content: string): BlogHeading[] {
	const slugger = new GithubSlugger()
	return markdown.parse(content).children.flatMap((node) => {
		if (node.type !== 'heading') return []
		const text = toString(node)
		const id = slugger.slug(text)
		if (node.depth !== 2 && node.depth !== 3) return []
		return [{ id, text, level: node.depth }]
	})
}

function extractQuoteHeadings(content: string): BlogHeading[] {
	return content.split('\n').flatMap((line) => {
		if (matchFigureLine(line) || /^>\s*\*\*/.test(line)) return []
		const quote = /^>\s+(.+)$/.exec(line)
		if (!quote) return []

		const text = renderedText(quote[1])
		if (!text) return []
		return [{ id: slug(text), text: headingLabel(text), level: 2 as const }]
	})
}

function renderedText(source: string) {
	return toString(markdown.parse(source)).trim()
}

function headingLabel(text: string) {
	const dot = text.indexOf('. ')
	const sentence = (dot === -1 ? text : text.slice(0, dot + 1)).trim()
	if (sentence.length <= 72) return sentence
	return `${sentence.slice(0, 69).trimEnd()}…`
}
