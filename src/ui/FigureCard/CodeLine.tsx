import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'
import { Text } from '@/ui/primitives/Text'

// Each indent level, in pixels.
const INDENT_PX = 16

type CodeLineProps = {
	number: number
	/** Nesting depth. */
	indent: number
	children: ReactNode
}

/** A numbered line of code, its number right-aligned in a gutter. */
export function CodeLine({ number, indent, children }: CodeLineProps) {
	return (
		<Stack
			as='li'
			direction='row'
			className='gap-3'
			style={{ paddingLeft: indent * INDENT_PX }}
		>
			<Text tone='muted' align='right' className='w-6 shrink-0'>
				{number}
			</Text>
			<Text tone='soft'>{children}</Text>
		</Stack>
	)
}
