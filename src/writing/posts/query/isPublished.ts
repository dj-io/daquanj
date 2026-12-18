import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'

export function isPublished(post: BlogPostMeta) {
	return !post.draft || process.env.NODE_ENV !== 'production'
}
