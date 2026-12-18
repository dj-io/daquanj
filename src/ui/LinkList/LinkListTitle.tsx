import type { ReactNode } from 'react'
import { Text } from '@/ui/primitives/Text'

export function LinkListTitle({ children }: { children: ReactNode }) {
	return (
		<Text
			as='h2'
			tone='default'
			weight='semibold'
			size='subtitle'
			leading='snug'
			tight
			className='mt-2'
		>
			{children}
		</Text>
	)
}
