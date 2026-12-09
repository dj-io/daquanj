import fs from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { BLOG_DIRECTORY } from '@/writing/posts/read/blogDirectory'
import { isPublished } from '@/writing/posts/query/isPublished'
import { POST_SLUG_PATTERN } from '@/writing/posts/read/postSlugPattern'
import { readArticleFile } from '@/writing/posts/read/readArticleFile'

/** A published post by slug, or undefined. Read once per request. */
export const getPostBySlug = cache((slug: string): BlogPost | undefined => {
	if (!POST_SLUG_PATTERN.test(slug)) return undefined
	if (!fs.existsSync(path.join(BLOG_DIRECTORY, slug, 'article.json'))) {
		return undefined
	}
	const post = readArticleFile(slug)
	return isPublished(post) ? post : undefined
})
