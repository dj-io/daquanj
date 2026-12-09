import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { SITE_URL } from '@/site/siteUrl'
import { getAuthor } from '@/writing/authors/getAuthor'

/** The post as schema.org BlogPosting structured data. */
function buildArticleJsonLd(post: BlogPost) {
	const url = `${SITE_URL}/writing/${post.slug}`
	const image = post.image?.startsWith('http')
		? post.image
		: post.image && `${SITE_URL}${post.image}`

	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.description,
		datePublished: `${post.date}T00:00:00.000Z`,
		url,
		mainEntityOfPage: url,
		image: image || undefined,
		wordCount: post.wordCount,
		timeRequired: `PT${post.readingTime}M`,
		author: post.authors.map((id) => {
			const author = getAuthor(id)
			return { '@type': 'Person', name: author.name, url: author.url }
		}),
	}
}

/** The post's structured data, for search engines. */
export function ArticleJsonLd({ post }: { post: BlogPost }) {
	// Escape '<' so the JSON can't close the script tag early.
	const json = JSON.stringify(buildArticleJsonLd(post)).replaceAll('<', '\\u003c')
	return (
		<script type='application/ld+json' dangerouslySetInnerHTML={{ __html: json }} />
	)
}
