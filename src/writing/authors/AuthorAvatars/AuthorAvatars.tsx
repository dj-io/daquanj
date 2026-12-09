import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'
import { AuthorAvatar } from '@/writing/authors/AuthorAvatars/AuthorAvatar'
import { postAuthors } from '@/writing/authors/postAuthors'

type AuthorAvatarsProps = {
	ids?: string[]
	/** Adjusts each avatar, e.g. its size. */
	avatarClassName?: string
}

/** A post's authors' avatars, overlapping. */
export function AuthorAvatars({ ids, avatarClassName }: AuthorAvatarsProps) {
	return (
		<Stack direction='row' align='center' className='-space-x-1.5' aria-hidden>
			{postAuthors(ids).map((author) => (
				<AuthorAvatar
					key={author.id}
					author={author}
					className={cn('ring-2 ring-background', avatarClassName)}
				/>
			))}
		</Stack>
	)
}
