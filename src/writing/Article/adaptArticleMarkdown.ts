import { matchFigureLine } from '@/writing/figures/placeholders/matchFigureLine'

const CALLOUT_TITLE = /^>\s*\*\*(.+)\*\*\s*$/

const ITALIC_CAPTION = /^\*(.+)\*$/

/** A post's Markdown with callouts and figures as MDX components. */
export function adaptArticleMarkdown(markdown: string) {
	return adaptFigurePlaceholders(adaptCalloutPlaceholders(markdown))
}

/** Turns `> **Title**` lines into `<Callout>` tags for MDX. */
function adaptCalloutPlaceholders(markdown: string) {
	return markdown
		.split('\n')
		.map((line) => {
			const title = CALLOUT_TITLE.exec(line)
			return title ? `<Callout title=${JSON.stringify(title[1])} />` : line
		})
		.join('\n')
}

/**
 * Turns figure lines into `<BlogFigure>` tags for MDX. An italic line right
 * after a figure line becomes its caption.
 */
function adaptFigurePlaceholders(markdown: string) {
	const lines = markdown.split('\n')
	const output: string[] = []

	for (let index = 0; index < lines.length; index += 1) {
		const placeholder = matchFigureLine(lines[index])
		if (!placeholder) {
			output.push(lines[index])
			continue
		}

		const id = JSON.stringify(placeholder.id)
		const next = nextNonBlank(lines, index + 1)
		const caption =
			next < lines.length ? ITALIC_CAPTION.exec(lines[next].trim()) : null
		if (caption) {
			output.push(`<BlogFigure id=${id}>`, caption[1], '</BlogFigure>')
			index = next
			continue
		}
		output.push(`<BlogFigure id=${id} />`)
	}

	return output.join('\n')
}

function nextNonBlank(lines: string[], from: number) {
	let cursor = from
	while (cursor < lines.length && lines[cursor].trim() === '') cursor += 1
	return cursor
}
