import { getAllPosts } from '@/writing/posts/query/getAllPosts'

export function postStaticParams() {
	return getAllPosts().map((post) => ({ slug: post.slug }))
}
