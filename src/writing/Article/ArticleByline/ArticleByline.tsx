import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'
import { MetaLine } from '@/ui/typography/MetaLine'
import { AuthorAvatars } from '@/writing/authors/AuthorAvatars'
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
		<Stack direction='row' align='center' className='mt-5 gap-2.5'>
			<AuthorAvatars ids={post.authors} />
			<MetaLine as='p' size='sm' wrap>
				<BylineAuthors authors={postAuthors(post.authors)} />
				<Text aria-hidden>·</Text>
				<Text as='time' dateTime={post.date}>
					{formatPostDateLong(post.date)}
				</Text>
				<Text aria-hidden>·</Text>
				<Text>{post.readingTime} min read</Text>
			</MetaLine>

		</Stack>
	)
}
