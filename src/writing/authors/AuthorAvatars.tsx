import { Avatar } from '@/ui/Avatar/Avatar'
import { AvatarStack } from '@/ui/Avatar/AvatarStack'
import { postAuthors } from '@/writing/authors/postAuthors'

type AuthorAvatarsProps = {
	ids?: string[]
	size?: 'sm' | 'md'
}

/** A post's authors' avatars, overlapping. */
export function AuthorAvatars({ ids, size = 'md' }: AuthorAvatarsProps) {
	return (
		<AvatarStack>
			{postAuthors(ids).map((author) => (
				<Avatar key={author.id} image={author.image} initial={author.initial} size={size} />
			))}
		</AvatarStack>
	)
}
