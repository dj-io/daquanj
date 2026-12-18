import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Text } from '@/ui/primitives/Text'

type EmptyNoteProps = {
	children: ReactNode
	inset?: boolean
}

export function EmptyNote({ children, inset = false }: EmptyNoteProps) {
	return (
		<Text as='p' size='sm' tone='muted' className={cn('py-16', inset && 'px-5')}>
			{children}
		</Text>
	)
}
