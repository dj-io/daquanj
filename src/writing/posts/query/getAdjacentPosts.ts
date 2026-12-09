import { getAllPosts } from '@/writing/posts/query/getAllPosts'

/** The posts published just before and after this one, if any. */
export function getAdjacentPosts(slug: string) {
	const posts = getAllPosts()
	const index = posts.findIndex((post) => post.slug === slug)

	return {
		newer: index > 0 ? posts[index - 1] : undefined,
		older:
			index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
	}
}
