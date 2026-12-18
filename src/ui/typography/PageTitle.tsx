import type { ReactNode } from 'react'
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
			size='title'
			leading='title'
			tight
			className={className}
		>
			{children}
		</Text>
	)
}
