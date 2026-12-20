import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

type TableOfContentsProps = { label: string; children: ReactNode }

export function TableOfContents({ label, children }: TableOfContentsProps) {
	return (
		<Stack as='nav' aria-label={label} gap='md'>
			<Text size='xs' tone='muted' mono caps className='tracking-wider'>
				{label}
			</Text>
			<Box as='ol' className='space-y-2.5'>
				{children}
			</Box>
		</Stack>
	)
}
