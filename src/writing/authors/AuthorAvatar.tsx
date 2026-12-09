import Image from 'next/image'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'
import type { BlogAuthor } from '@/writing/authors/blogAuthors'

type AuthorAvatarProps = {
	author: BlogAuthor
	className?: string
}

/** An author's photo, or their initial on a coloured disc. */
export function AuthorAvatar({ author, className }: AuthorAvatarProps) {
	if (author.image) {
		return (
			<Image
				src={author.image}
				alt=''
				width={48}
				height={48}
				className={cn('size-7 rounded-full object-cover', className)}
			/>
		)
	}

	return (
		<Text
			className={cn(
				'flex size-7 items-center justify-center rounded-full bg-grit text-[11px] font-semibold text-white',
				className,
			)}
		>
			{author.initial}
		</Text>
	)
}
