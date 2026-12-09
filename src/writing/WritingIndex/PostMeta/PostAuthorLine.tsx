import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { AuthorAvatars } from '@/writing/authors/AuthorAvatars/AuthorAvatars'
import { postAuthors } from '@/writing/authors/postAuthors'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'

type PostAuthorLineProps = {
	post: Pick<BlogPostMeta, 'authors' | 'readingTime'>
	/** How to show reading time: '4 min read' or '4m'. */
	readingLabel: (minutes: number) => string
	className?: string
}

/** Small avatars, the authors' names, and the reading time. */
export function PostAuthorLine({
	post,
	readingLabel,
	className,
}: PostAuthorLineProps) {
	const names = postAuthors(post.authors)
		.map((author) => author.name)
		.join(', ')

	return (
		<Stack
			direction='row'
			align='center'
			gap='sm'
			className={cn('text-muted-foreground', className)}
		>
			<AuthorAvatars ids={post.authors} avatarClassName='size-5 ring-1 ring-background' />
			<Text>
				{names} · {readingLabel(post.readingTime)}
			</Text>
		</Stack>
	)
}
