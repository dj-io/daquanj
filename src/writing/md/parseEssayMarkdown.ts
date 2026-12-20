import { Lexer, lexer, type Token, type Tokens } from 'marked'

export type TocEntry = { id: string; text: string; number?: number }

export type EssayBlock =
	| {
			kind: 'heading'
			id: string
			text: string
			depth: 2 | 3
			unnumbered: boolean
			number?: number
			tokens: Token[]
	  }
	| { kind: 'paragraph'; tokens: Token[] }
	| { kind: 'list'; ordered: boolean; items: Token[][] }
	| { kind: 'quote'; id: string; text: string; tokens: Token[] }
	| { kind: 'note'; tokens: Token[] }
	| { kind: 'code'; code: string }
	| { kind: 'figure'; name: string; caption: Token[] }
	| { kind: 'table'; header: Token[][]; rows: Token[][][] }
	| { kind: 'rule' }

export type EssayDocument = {
	title: string
	lead: Token[]
	summary: string
	blocks: EssayBlock[]
	toc: TocEntry[]
	wordCount: number
}

const NOTE_ALERT = /^\[!NOTE\]\s*/
const PANDOC_UNNUMBERED_MARK = /\s*\{-\}\s*$/
const FIGURE_FENCE = /^figure\s+(\S+)$/
const TOC_LABEL_LENGTH = 72

export function parseEssayMarkdown(markdown: string): EssayDocument {
	const tokens = lexer(markdown).filter((token) => token.type !== 'space')
	const [title, lead, ...rest] = tokens
	if (title?.type !== 'heading' || title.depth !== 1) {
		throw new Error('An essay starts with its # title.')
	}
	if (lead?.type !== 'paragraph') {
		throw new Error(`"${title.text}" needs a lead paragraph after its title.`)
	}
	const blocks = numberSections(withUniqueIds(rest.map(toBlock)))
	return {
		title: title.text,
		lead: (lead as Tokens.Paragraph).tokens,
		summary: plainText(lead.text),
		blocks,
		toc: tableOfContents(blocks),
		wordCount: countWords(tokens),
	}
}

function toBlock(token: Token): EssayBlock {
	switch (token.type) {
		case 'heading':
			return heading(token as Tokens.Heading)
		case 'paragraph':
			return { kind: 'paragraph', tokens: (token as Tokens.Paragraph).tokens }
		case 'list':
			return list(token as Tokens.List)
		case 'blockquote':
			return quoteOrNote(token as Tokens.Blockquote)
		case 'code':
			return codeOrFigure(token as Tokens.Code)
		case 'table':
			return table(token as Tokens.Table)
		case 'hr':
			return { kind: 'rule' }
		default:
			throw new Error(
				`Essays don't draw Markdown's "${token.type}": ` +
					token.raw.slice(0, 60),
			)
	}
}

function heading(token: Tokens.Heading): EssayBlock {
	if (token.depth !== 2 && token.depth !== 3) {
		throw new Error(`Essay headings are ## or ###: ${token.raw.trim()}`)
	}
	const unnumbered = PANDOC_UNNUMBERED_MARK.test(token.text)
	const markdown = token.text.replace(PANDOC_UNNUMBERED_MARK, '')
	const text = plainText(markdown)
	return {
		kind: 'heading',
		depth: token.depth,
		id: slugify(text),
		text,
		unnumbered,
		tokens: unnumbered ? Lexer.lexInline(markdown) : token.tokens,
	}
}

function plainText(markdown: string) {
	return markdown
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/[`*_]/g, '')
		.trim()
}

function slugify(text: string) {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
}

function list(token: Tokens.List): EssayBlock {
	return {
		kind: 'list',
		ordered: token.ordered,
		items: token.items.map(listItemText),
	}
}

function listItemText(item: Tokens.ListItem): Token[] {
	return item.tokens.flatMap((token) => {
		if (token.type === 'text' || token.type === 'paragraph') {
			return (token as Tokens.Text).tokens ?? [token]
		}
		throw new Error(`An essay list item holds text only: ${item.raw.trim()}`)
	})
}

function quoteOrNote(token: Tokens.Blockquote): EssayBlock {
	const alert = NOTE_ALERT.exec(token.text)
	if (alert) {
		const note = token.text.slice(alert[0].length)
		return { kind: 'note', tokens: inlineOf(note) }
	}
	const text = plainText(token.text).replace(/\s+/g, ' ')
	return {
		kind: 'quote',
		id: slugify(text),
		text,
		tokens: inlineOf(token.text),
	}
}

function inlineOf(markdown: string): Token[] {
	return lexer(markdown)
		.filter((block) => block.type === 'paragraph')
		.flatMap((paragraph) => (paragraph as Tokens.Paragraph).tokens)
}

function codeOrFigure(token: Tokens.Code): EssayBlock {
	const figure = FIGURE_FENCE.exec(token.lang ?? '')
	if (!figure) return { kind: 'code', code: token.text }
	return { kind: 'figure', name: figure[1], caption: inlineOf(token.text) }
}

function table(token: Tokens.Table): EssayBlock {
	return {
		kind: 'table',
		header: token.header.map((cell) => cell.tokens),
		rows: token.rows.map((row) => row.map((cell) => cell.tokens)),
	}
}

function withUniqueIds(blocks: EssayBlock[]): EssayBlock[] {
	const taken = new Set<string>()
	return blocks.map((block) => {
		if (block.kind !== 'heading' && block.kind !== 'quote') return block
		const id = freeId(block.id, taken)
		taken.add(id)
		return { ...block, id }
	})
}

function freeId(id: string, taken: ReadonlySet<string>) {
	if (!taken.has(id)) return id
	let suffix = 2
	while (taken.has(`${id}-${suffix}`)) suffix += 1
	return `${id}-${suffix}`
}

function numberSections(blocks: EssayBlock[]): EssayBlock[] {
	let sections = 0
	return blocks.map((block) =>
		block.kind === 'heading' && block.depth === 2 && !block.unnumbered
			? { ...block, number: ++sections }
			: block,
	)
}

function tableOfContents(blocks: EssayBlock[]): TocEntry[] {
	const sections = sectionEntries(blocks)
	return sections.length > 0 ? sections : pullQuoteEntries(blocks)
}

function sectionEntries(blocks: EssayBlock[]): TocEntry[] {
	return blocks.flatMap((block) =>
		block.kind === 'heading' && block.depth === 2
			? [{ id: block.id, text: block.text, number: block.number }]
			: [],
	)
}

function pullQuoteEntries(blocks: EssayBlock[]): TocEntry[] {
	return blocks.flatMap((block) =>
		block.kind === 'quote'
			? [{ id: block.id, text: firstSentenceLabel(block.text) }]
			: [],
	)
}

function firstSentenceLabel(text: string) {
	const dot = text.indexOf('. ')
	const sentence = dot === -1 ? text : text.slice(0, dot + 1)
	if (sentence.length <= TOC_LABEL_LENGTH) return sentence
	return `${sentence.slice(0, TOC_LABEL_LENGTH - 3).trimEnd()}…`
}

function countWords(tokens: Token[]) {
	return tokens
		.filter((token) => token.type !== 'code')
		.map((token) => plainText(token.raw))
		.join(' ')
		.split(/\s+/)
		.filter(Boolean).length
}
