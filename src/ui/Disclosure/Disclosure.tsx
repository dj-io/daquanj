import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

type DisclosureProps = {
	summary: ReactNode
	children: ReactNode
}

export function Disclosure({ summary, children }: DisclosureProps) {
	return (
		<Box as='details' className='group rounded-lg bg-muted/80 open:bg-muted'>
			<Box
				as='summary'
				className='flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden'
			>
				<Text
					aria-hidden
					size='3xs'
					leading='none'
					className='inline-block transition-transform duration-200 group-open:rotate-90'
				>
					▶
				</Text>
				{summary}
			</Box>
			<Box className='px-4 pb-4'>{children}</Box>
		</Box>
	)
}
