import { Text } from '@/ui/primitives/Text'
import { MetaLine } from '@/ui/typography/MetaLine'
import { AuthorAvatars } from '@/writing/authors/AuthorAvatars'
import { postAuthors } from '@/writing/authors/postAuthors'
import type { EssayEntry } from '@/writing/catalog/writingCatalog'

type PostAuthorLineProps = {
	post: Pick<EssayEntry, 'authors' | 'readingTime'>
	readingLabel: (minutes: number) => string
	size: 'xs' | 'caption'
	className?: string
}

export function PostAuthorLine({
	post,
	readingLabel,
	size,
	className,
}: PostAuthorLineProps) {
	const names = postAuthors(post.authors)
		.map((author) => author.name)
		.join(', ')

	return (
		<MetaLine size={size} gap='normal' className={className}>
			<AuthorAvatars ids={post.authors} size='sm' />
			<Text>
				{names} · {readingLabel(post.readingTime)}
			</Text>
		</MetaLine>
	)
}
