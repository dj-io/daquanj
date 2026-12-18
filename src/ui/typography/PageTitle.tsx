import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

type PageTitleProps = {
	children: ReactNode
	className?: string
}

export function PageTitle({ children, className }: PageTitleProps) {
	return (
		<Text
			as='h1'
			tone='default'
			weight='bold'
			tight
			className={cn('text-[2.35rem] leading-[1.12] sm:text-5xl', className)}
		>
			{children}
		</Text>
	)
}
