import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'

/** Drafts show in development only. */
export function isPublished(post: BlogPostMeta) {
	return !post.draft || process.env.NODE_ENV !== 'production'
}
