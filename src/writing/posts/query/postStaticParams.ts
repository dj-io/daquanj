import { getAllPosts } from '@/writing/posts/query/getAllPosts'

/** A route param per published post, for routes under /writing/<slug>. */
export function postStaticParams() {
	return getAllPosts().map((post) => ({ slug: post.slug }))
}
