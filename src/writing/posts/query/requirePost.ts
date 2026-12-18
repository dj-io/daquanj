import { notFound } from 'next/navigation'
import type { SlugParams } from '@/writing/posts/model/SlugParams'
import type { BlogPost } from '@/writing/posts/model/BlogPost'
import { getPostBySlug } from '@/writing/posts/query/getPostBySlug'

// 404s when there's none.
export async function requirePost({ params }: SlugParams): Promise<BlogPost> {
	const post = getPostBySlug((await params).slug)
	if (!post) notFound()
	return post
}
