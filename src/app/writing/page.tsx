import { writingCatalog } from '@/writing/catalog/writingCatalog'
import { WritingIndex } from '@/writing/WritingIndex/WritingIndex'

export default function Page() {
	return <WritingIndex posts={writingCatalog.essays()} />
}
