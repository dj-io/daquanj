import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { SITE_URL } from '@/site/siteUrl'
import { DEFAULT_AUTHOR_IDS } from '@/writing/authors/defaultAuthorIds'
import { getAuthor } from '@/writing/authors/getAuthor'
import { essayFile } from '@/writing/catalog/essayFile'
import {
	type EssayCover,
	type EssayHeadings,
	WRITING_NAV,
	type WritingNavEssay,
} from '@/writing/catalog/writingNav'
import {
	type EssayDocument,
	parseEssayMarkdown,
} from '@/writing/md/parseEssayMarkdown'
import { BLOG_TOPICS, type BlogTopicSlug } from '@/writing/topics/blogTopics'

export type EssayEntry = {
	slug: string
	topic: BlogTopicSlug
	href: string
	title: string
	description: string
	date: string
	authors: string[]
	cover?: EssayCover
	headings: EssayHeadings
	wordCount: number
	readingTime: number
}

export type EssaySource = {
	slug: string
	markdown: string
	published: string
}

type Listing = { topic: BlogTopicSlug; essay: WritingNavEssay }

const WRITING = join(process.cwd(), 'src/writing')
const REREAD_EACH_REQUEST = process.env.NODE_ENV === 'development'
const SHOW_DRAFTS = process.env.NODE_ENV !== 'production'
const WORDS_PER_MINUTE = 220

function isShown(essay: WritingNavEssay) {
	return !essay.draft || SHOW_DRAFTS
}

function listing(slug: string): Listing | undefined {
	for (const { topic, essays } of WRITING_NAV) {
		const essay = essays.find((candidate) => candidate.slug === slug)
		if (essay && isShown(essay)) return { topic, essay }
	}
	return undefined
}

function essayHref(slug: string) {
	return `/writing/${slug}`
}

function authorsOf(essay: WritingNavEssay) {
	return essay.authors?.length ? essay.authors : DEFAULT_AUTHOR_IDS
}

function withFrontMatter({ topic, essay }: Listing, markdown: string) {
	const authors = authorsOf(essay).map((id) => getAuthor(id).name)
	const field = (name: string, value: string) =>
		`${name}: ${JSON.stringify(value)}`
	return [
		'---',
		field('date', essay.date),
		field('authors', authors.join(', ')),
		field('topic', BLOG_TOPICS[topic].label),
		field('canonical', `${SITE_URL}${essayHref(essay.slug)}`),
		'---',
		'',
		markdown.trim(),
		'',
	].join('\n')
}

function read(slug: string): EssaySource | undefined {
	const listed = listing(slug)
	if (!listed) return undefined
	const file = join(WRITING, essayFile(listed.topic, slug))
	const markdown = readFileSync(file, 'utf8')
	return { slug, markdown, published: withFrontMatter(listed, markdown) }
}

function remember<Value>(
	memo: Map<string, Value>,
	slug: string,
	readValue: () => Value,
): Value {
	if (REREAD_EACH_REQUEST) return readValue()
	if (!memo.has(slug)) memo.set(slug, readValue())
	return memo.get(slug) as Value
}

function newestFirst(a: EssayEntry, b: EssayEntry) {
	return b.date.localeCompare(a.date)
}

class WritingCatalog {
	private readonly sources = new Map<string, EssaySource | undefined>()
	private readonly documents = new Map<string, EssayDocument | undefined>()

	essays(topic?: BlogTopicSlug): EssayEntry[] {
		return WRITING_NAV.filter((group) => !topic || group.topic === topic)
			.flatMap((group) =>
				group.essays
					.filter(isShown)
					.map((essay) => this.toEntry({ topic: group.topic, essay })),
			)
			.sort(newestFirst)
	}

	entry(slug: string): EssayEntry | undefined {
		const listed = listing(slug)
		return listed && this.toEntry(listed)
	}

	adjacent(slug: string) {
		const essays = this.essays()
		const index = essays.findIndex((essay) => essay.slug === slug)
		return {
			newer: index > 0 ? essays[index - 1] : undefined,
			older: index >= 0 ? essays[index + 1] : undefined,
		}
	}

	slugs() {
		return this.essays().map(({ slug }) => ({ slug }))
	}

	source(slug: string): EssaySource | undefined {
		return remember(this.sources, slug, () => read(slug))
	}

	document(slug: string): EssayDocument | undefined {
		return remember(this.documents, slug, () => {
			const source = this.source(slug)
			return source && parseEssayMarkdown(source.markdown)
		})
	}

	private toEntry({ topic, essay }: Listing): EssayEntry {
		const document = this.document(essay.slug)
		if (!document) throw new Error(`No essay is listed as "${essay.slug}".`)
		return {
			slug: essay.slug,
			topic,
			href: essayHref(essay.slug),
			title: document.title,
			description: document.summary,
			date: essay.date,
			authors: authorsOf(essay),
			cover: essay.cover,
			headings: essay.headings ?? 'plain',
			wordCount: document.wordCount,
			readingTime: Math.max(
				1,
				Math.round(document.wordCount / WORDS_PER_MINUTE),
			),
		}
	}
}

export const writingCatalog = new WritingCatalog()
