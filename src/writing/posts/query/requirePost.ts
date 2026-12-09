import { notFound } from 'next/navigation'
import type { SlugParams } from '@/writing/posts/model/SlugParams'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { getPostBySlug } from '@/writing/posts/query/getPostBySlug'

/** The published post a route's slug names; a 404 if there's none. */
export async function requirePost({ params }: SlugParams): Promise<BlogPost> {
	const post = getPostBySlug((await params).slug)
	if (!post) notFound()
	return post
}
