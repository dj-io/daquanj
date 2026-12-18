import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAuthor } from '@/writing/authors/getAuthor'
import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { toUtcDate } from '@/writing/dates/toUtcDate'
import { WRITING_PAGES } from '@/writing/catalog/writingPages'

export function generateStaticParams() {
	return writingCatalog.slugs()
}

export async function generateMetadata({
	params,
}: PageProps<'/writing/[slug]'>): Promise<Metadata> {
	const entry = writingCatalog.entry((await params).slug)
	if (!entry) return {}

	const authors = entry.authors.map((id) => {
		const author = getAuthor(id)
		return author.url
			? { name: author.name, url: author.url }
			: { name: author.name }
	})
	const images = entry.cover && [{ url: entry.cover.src, alt: entry.cover.alt }]

	return {
		title: `${entry.title} · Writing`,
		description: entry.description,
		authors,
		openGraph: {
			title: entry.title,
			description: entry.description,
			type: 'article',
			publishedTime: toUtcDate(entry.date).toISOString(),
			authors: authors.map((author) => author.name),
			images,
		},
		twitter: {
			card: 'summary_large_image',
			title: entry.title,
			description: entry.description,
			images,
		},
		alternates: {
			canonical: entry.href,
			types: { 'text/markdown': `${entry.href}/index.md` },
		},
	}
}

export default async function Page({ params }: PageProps<'/writing/[slug]'>) {
	const { slug } = await params
	const Essay = WRITING_PAGES[slug]
	if (!Essay || !writingCatalog.entry(slug)) notFound()
	return <Essay />
}
