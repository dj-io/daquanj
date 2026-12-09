import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { AuthorAvatars } from '@/writing/authors/AuthorAvatars/AuthorAvatars'
import { postAuthors } from '@/writing/authors/postAuthors'
import { formatPostDateLong } from '@/writing/dates/formatPostDateLong'
import type { BlogPostMeta } from '@/writing/posts/model/BlogPostMeta'
import { BylineAuthors } from '@/writing/Article/ArticleByline/BylineAuthors'

type ArticleBylineProps = {
	post: Pick<BlogPostMeta, 'date' | 'readingTime' | 'authors'>
}

/** Who wrote the post, when, and how long it takes to read. */
export function ArticleByline({ post }: ArticleBylineProps) {
	return (
		<Stack direction='row' align='center' className='mt-5 gap-2.5 text-sm'>
			<AuthorAvatars ids={post.authors} />
			<Stack
				as='p'
				direction='row'
				align='center'
				wrap
				className='gap-x-1.5 text-muted-foreground'
			>
				<BylineAuthors authors={postAuthors(post.authors)} />
				<Text aria-hidden>·</Text>
				<Text as='time' dateTime={post.date}>
					{formatPostDateLong(post.date)}
				</Text>
				<Text aria-hidden>·</Text>
				<Text>{post.readingTime} min read</Text>
			</Stack>
		</Stack>
	)
}
