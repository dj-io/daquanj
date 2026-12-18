import { getAllPosts } from '@/writing/posts/query/getAllPosts'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

export default function Page() {
	return <WritingIndex posts={getAllPosts()} />
}
