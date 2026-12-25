import { ReadingColumn } from '@/ui/layout/ReadingColumn'
import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { Article } from '@/writing/md/primitives/MarkdownPage/Article/Article'
import { ArticleJsonLd } from '@/writing/md/primitives/MarkdownPage/ArticleJsonLd'
import { ArticlePager } from '@/writing/md/primitives/MarkdownPage/ArticlePager'

export function MarkdownPage({ slug }: { slug: string }) {
	const entry = writingCatalog.entry(slug)
	const document = writingCatalog.document(slug)
	if (!entry || !document) throw new Error(`No essay is listed as "${slug}".`)
	const { older, newer } = writingCatalog.adjacent(slug)

	return (
		<>
			<ArticleJsonLd entry={entry} />
			<ReadingColumn>
				<Article entry={entry} document={document} />
				<ArticlePager older={older} newer={newer} />
			</ReadingColumn>
		</>
	)
}
