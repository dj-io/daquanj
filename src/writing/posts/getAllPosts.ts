import { cache } from 'react'
import { parsePostDate } from '@/writing/dates/parsePostDate'
import type { BlogPost } from '@/writing/posts/BlogPost'
import type { BlogPostMeta } from '@/writing/posts/BlogPostMeta'
import { isPublished } from '@/writing/posts/isPublished'
import { readArticleFile } from '@/writing/posts/readArticleFile'
import fs from 'node:fs'
import path from 'node:path'
import { BLOG_DIRECTORY } from '@/writing/posts/blogDirectory'
import { POST_SLUG_PATTERN } from '@/writing/posts/postSlugPattern'

/** Every published post, newest first. Read once per request. */
export const getAllPosts = cache((): BlogPost[] =>
	listPostSlugs().map(readArticleFile).filter(isPublished).sort(newestFirst),
)

function newestFirst(a: BlogPostMeta, b: BlogPostMeta) {
	return parsePostDate(b.date).getTime() - parsePostDate(a.date).getTime()
}

/** Every post folder with a valid slug and an article.json. */
function listPostSlugs() {
	if (!fs.existsSync(BLOG_DIRECTORY)) return []
	return fs
		.readdirSync(BLOG_DIRECTORY, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.filter(
			(slug) =>
				POST_SLUG_PATTERN.test(slug) &&
				fs.existsSync(path.join(BLOG_DIRECTORY, slug, 'article.json')),
		)
}
