import { ReadingColumn } from '@/ui/layout/ReadingColumn'
import type { EssayFigures } from '@/writing/md/primitives/MarkdownBody/MarkdownBlock'
import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { Article } from '@/writing/md/primitives/MarkdownPage/Article/Article'
import { ArticleJsonLd } from '@/writing/md/primitives/MarkdownPage/ArticleJsonLd'
import { ArticlePager } from '@/writing/md/primitives/MarkdownPage/ArticlePager'

type MarkdownPageProps = { slug: string; figures?: EssayFigures }

export function MarkdownPage({ slug, figures = {} }: MarkdownPageProps) {
	const entry = writingCatalog.entry(slug)
	const document = writingCatalog.document(slug)
	if (!entry || !document) throw new Error(`No essay is listed as "${slug}".`)
	const { older, newer } = writingCatalog.adjacent(slug)

	return (
		<>
			<ArticleJsonLd entry={entry} />
			<ReadingColumn>
				<Article entry={entry} document={document} figures={figures} />
				<ArticlePager older={older} newer={newer} />
			</ReadingColumn>
		</>
	)
}
