import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

type CalloutProps = {
	title: string
	children?: ReactNode
}

/** A boxed note in a post, from a `> **Title**` line. */
export function Callout({ title, children }: CalloutProps) {
	return (
		<Stack
			role='note'
			gap='sm'
			className='relative my-8 w-full border border-dashed border-blog-accent/40 px-4 pb-3.5 pt-4 text-sm text-muted-foreground'
		>
			<Text as='h5' size='sm' tone='default' tight>
				{title}
			</Text>
			{children ? (
				<Box className='text-sm leading-6 [&_p]:my-0'>{children}</Box>
			) : null}
		</Stack>
	)
}
