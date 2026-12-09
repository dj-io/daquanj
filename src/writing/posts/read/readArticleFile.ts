import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { SITE_URL } from '@/site/siteUrl'
import { WRITING_PATH } from '@/site/writingPath'
import { coverImageFromFigures } from '@/writing/figures/cover/coverImageFromFigures'
import { coverVisualFromFigures } from '@/writing/figures/cover/coverVisualFromFigures'
import { parseFiguresFile } from '@/writing/figures/parseFiguresFile'
import { extractFigurePlaceholders } from '@/writing/figures/placeholders/extractFigurePlaceholders'
import { validateFigurePlaceholders } from '@/writing/figures/placeholders/validateFigurePlaceholders'
import { extractHeadings } from '@/writing/headings/extractHeadings'
import { topicFromTag } from '@/writing/topics/topicFromTag'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { BLOG_DIRECTORY } from '@/writing/posts/read/blogDirectory'
import { buildArticleMarkdown } from '@/writing/posts/read/buildArticleMarkdown'
import { parseFrontmatter } from '@/writing/posts/read/parseFrontmatter'
import { readingStats } from '@/writing/posts/read/readingStats'

/** Reads, checks and derives everything about one post. Throws if invalid. */
export function readArticleFile(slug: string): BlogPost {
	const raw = readJson(slug)
	const frontmatter = parseFrontmatter(objectOrEmpty(raw.frontmatter), slug)
	const { content } = matter(requireMarkdown(raw, slug))

	const figures = parseFiguresFile(slug, raw)
	const placeholders = extractFigurePlaceholders(content)
	validateFigurePlaceholders(slug, placeholders, figures)
	const figureIds = placeholders.map((placeholder) => placeholder.id)

	const { wordCount, readingTime } = readingStats(content)
	const canonicalUrl = `${SITE_URL}${WRITING_PATH}/${slug}`
	const markdown = buildArticleMarkdown(frontmatter, content, canonicalUrl)
	const headings = extractHeadings(content)
	const cover = coverImageFromFigures(figureIds, figures)

	return {
		slug,
		title: frontmatter.title,
		description: frontmatter.description,
		date: frontmatter.date,
		topic: topicFromTag(frontmatter.tag),
		authors: frontmatter.authors,
		tag: frontmatter.tag,
		doi: frontmatter.doi,
		image: cover?.src,
		imageAlt: cover?.alt,
		coverFigure: coverVisualFromFigures(figureIds, figures),
		draft: frontmatter.draft,
		readingTime,
		wordCount,
		headings,
		figureIds,
		content,
		markdown,
		figures,
		document: {
			slug,
			frontmatter: { ...frontmatter, slug },
			canonicalUrl,
			markdown,
			headings,
			readingTimeMinutes: readingTime,
			wordCount,
			figureIds,
			figures,
		},
	}
}

// The post's article.json, which must name the folder it sits in.
function readJson(slug: string) {
	const file = path.join(BLOG_DIRECTORY, slug, 'article.json')
	let raw: Record<string, unknown>
	try {
		raw = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, unknown>
	} catch {
		throw new Error(`Post "${slug}" has invalid article JSON`)
	}

	const named = typeof raw.slug === 'string' && raw.slug.trim()
	if ((named ? (raw.slug as string).trim() : slug) !== slug) {
		throw new Error(`Post "${slug}" slug does not match folder name`)
	}
	return raw
}

function objectOrEmpty(value: unknown) {
	return (value && typeof value === 'object' ? value : {}) as Record<
		string,
		unknown
	>
}

function requireMarkdown(raw: Record<string, unknown>, slug: string) {
	const markdown = typeof raw.markdown === 'string' ? raw.markdown : ''
	if (!markdown.trim()) throw new Error(`Post "${slug}" is missing markdown`)
	return markdown
}
