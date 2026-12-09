import { getAllPosts } from '@/writing/posts/query/getAllPosts'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

/** The writing index. */
export default function Page() {
	return <WritingIndex posts={getAllPosts()} />
}
