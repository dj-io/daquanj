import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

type TableOfContentsItemProps = {
	href: string
	number?: number
	active: boolean
	children: ReactNode
}

export function TableOfContentsItem({
	href,
	number,
	active,
	children,
}: TableOfContentsItemProps) {
	return (
		<Box as='li' className='relative text-[0.95rem] leading-snug'>
			{active && (
				<Box
					aria-hidden
					className='absolute top-[0.45em] -left-4 size-1.5 bg-foreground'
				/>
			)}
			<Box
				as='a'
				href={href}
				aria-current={active ? 'location' : undefined}
				className={cn(
					'transition-colors hover:text-foreground',
					active ? 'text-foreground' : 'text-muted-foreground',
				)}
			>
				{number !== undefined && (
					<Text tabular className='mr-1.5'>
						{number}
					</Text>
				)}
				{children}
			</Box>
		</Box>
	)
}
