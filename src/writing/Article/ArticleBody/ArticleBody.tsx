import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { Box } from '@/ui/primitives/Box'
import { adaptArticleMarkdown } from '@/writing/Article/ArticleBody/adaptArticleMarkdown'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import type { ReactNode } from 'react'
import type { MDXComponents } from 'mdx/types'
import { Tabs } from '@/ui/Tabs/Tabs'
import { TabsContent } from '@/ui/Tabs/TabsContent'
import { TabsList } from '@/ui/Tabs/TabsList'
import { TabsTrigger } from '@/ui/Tabs/TabsTrigger'
import type { BlogFigures } from '@/writing/figures/model/FigureRecord'
import { BlogFigure } from '@/writing/figures/BlogFigure/BlogFigure'
import { Callout } from '@/writing/Article/ArticleBody/prose/blocks/Callout'
import { ProseBulletList } from '@/writing/Article/ArticleBody/prose/lists/ProseBulletList'
import { ProseCode } from '@/writing/Article/ArticleBody/prose/text/ProseCode'
import { ProseCodeBlock } from '@/writing/Article/ArticleBody/prose/blocks/ProseCodeBlock'
import { ProseEmphasis } from '@/writing/Article/ArticleBody/prose/text/ProseEmphasis'
import { ProseHeading } from '@/writing/Article/ArticleBody/prose/headings/ProseHeading'
import { ProseImage } from '@/writing/Article/ArticleBody/prose/blocks/ProseImage'
import { ProseLink } from '@/writing/Article/ArticleBody/prose/text/ProseLink'
import { ProseListItem } from '@/writing/Article/ArticleBody/prose/lists/ProseListItem'
import { ProseNote } from '@/writing/Article/ArticleBody/prose/blocks/ProseNote'
import { ProseNumberedList } from '@/writing/Article/ArticleBody/prose/lists/ProseNumberedList'
import { ProseParagraph } from '@/writing/Article/ArticleBody/prose/text/ProseParagraph'
import { ProseQuote } from '@/writing/Article/ArticleBody/prose/blocks/ProseQuote'
import { ProseRule } from '@/writing/Article/ArticleBody/prose/blocks/ProseRule'
import { ProseStrong } from '@/writing/Article/ArticleBody/prose/text/ProseStrong'
import { ProseSubheading } from '@/writing/Article/ArticleBody/prose/headings/ProseSubheading'
import { ProseTable } from '@/writing/Article/ArticleBody/prose/table/ProseTable'
import { ProseTableCell } from '@/writing/Article/ArticleBody/prose/table/ProseTableCell'
import { ProseTableHeader } from '@/writing/Article/ArticleBody/prose/table/ProseTableHeader'
import { ProseTitle } from '@/writing/Article/ArticleBody/prose/headings/ProseTitle'

/**
 * What MDX draws each Markdown element and post component with.
 * @param figures the post's figures, looked up by `<BlogFigure id>`.
 * @param priorityFigureId the figure to load first: the post's lead image.
 */
function createMdxComponents(
	figures: BlogFigures,
	priorityFigureId?: string,
): MDXComponents {
	return {
		h1: ProseTitle,
		h2: ProseHeading,
		h3: ProseSubheading,
		p: ProseParagraph,
		a: ProseLink,
		ul: ProseBulletList,
		ol: ProseNumberedList,
		li: ProseListItem,
		blockquote: ProseQuote,
		hr: ProseRule,
		strong: ProseStrong,
		em: ProseEmphasis,
		code: ProseCode,
		pre: ProseCodeBlock,
		img: ProseImage,
		table: ProseTable,
		th: ProseTableHeader,
		td: ProseTableCell,
		Note: ProseNote,
		Callout,
		Tabs,
		TabsList,
		TabsTrigger,
		TabsContent,
		BlogFigure: ({ id, children }: { id: string; children?: ReactNode }) => (
			<BlogFigure
				id={id}
				record={figures[id]}
				caption={children}
				priority={id === priorityFigureId}
			/>
		),
	}
}

/** The post's Markdown, drawn with the site's prose and figures. */
export function ArticleBody({ post }: { post: BlogPost }) {
	// Load the lead image first; failing that, the first figure.
	const priorityFigureId =
		post.figureIds.find((id) => post.figures[id]?.kind === 'image') ??
		post.figureIds[0]

	return (
		<Box className='blog-prose mt-8'>
			<MDXRemote
				source={adaptArticleMarkdown(post.content)}
				components={createMdxComponents(post.figures, priorityFigureId)}
				options={{
					mdxOptions: {
						remarkPlugins: [remarkGfm],
						rehypePlugins: [rehypeSlug],
					},
				}}
			/>
		</Box>
	)
}
