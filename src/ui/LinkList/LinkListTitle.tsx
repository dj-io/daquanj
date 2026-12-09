import type { ReactNode } from 'react'
import { Text } from '@/ui/primitives/Text'

/** A link row's title. */
export function LinkListTitle({ children }: { children: ReactNode }) {
	return (
		<Text
			as='h2'
			tone='default'
			weight='semibold'
			leading='snug'
			tight
			className='mt-2 text-[1.15rem]'
		>
			{children}
		</Text>
	)
}
