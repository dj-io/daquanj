import { SITE_URL } from '@/site/siteUrl'
import { getAuthor } from '@/writing/authors/getAuthor'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'
import { toUtcDate } from '@/writing/dates/toUtcDate'

function buildArticleJsonLd(entry: EssayEntry) {
	const url = `${SITE_URL}${entry.href}`

	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: entry.title,
		description: entry.description,
		datePublished: toUtcDate(entry.date).toISOString(),
		url,
		mainEntityOfPage: url,
		image: entry.cover && `${SITE_URL}${entry.cover.src}`,
		wordCount: entry.wordCount,
		timeRequired: `PT${entry.readingTime}M`,
		author: entry.authors.map((id) => {
			const author = getAuthor(id)
			return { '@type': 'Person', name: author.name, url: author.url }
		}),
	}
}

function scriptSafeJson(value: unknown) {
	return JSON.stringify(value).replaceAll('<', '\\u003c')
}

export function ArticleJsonLd({ entry }: { entry: EssayEntry }) {
	const json = scriptSafeJson(buildArticleJsonLd(entry))
	return (
		<script type='application/ld+json' dangerouslySetInnerHTML={{ __html: json }} />
	)
}
