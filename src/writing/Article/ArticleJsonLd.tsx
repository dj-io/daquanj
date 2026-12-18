import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { SITE_URL } from '@/site/siteUrl'
import { getAuthor } from '@/writing/authors/getAuthor'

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

function scriptSafeJson(value: unknown) {
	return JSON.stringify(value).replaceAll('<', '\\u003c')
}

export function ArticleJsonLd({ post }: { post: BlogPost }) {
	const json = scriptSafeJson(buildArticleJsonLd(post))
	return (
		<script type='application/ld+json' dangerouslySetInnerHTML={{ __html: json }} />
	)
}
