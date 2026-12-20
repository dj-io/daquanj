import Link from 'next/link'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

const SIDES = {
	previous: 'col-start-1 items-start text-left',
	next: 'col-start-2 items-end text-right',
}

type PostPagerLinkProps = {
	href: string
	side: keyof typeof SIDES
	kicker: string
	title: string
}

export function PostPagerLink({
	href,
	side,
	kicker,
	title,
}: PostPagerLinkProps) {
	return (
		<Link
			href={href}
			className={cn('group flex flex-col gap-3', SIDES[side])}
		>
			<Text size='sm' tone='muted' mono caps className='tracking-[0.08em]'>
				{kicker}
			</Text>
			<Text
				size='xl'
				tone='default'
				leading='snug'
				className='transition-opacity group-hover:opacity-70'
			>
				{title}
			</Text>
		</Link>
	)
}
