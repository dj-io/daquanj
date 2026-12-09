import type { ReactNode } from 'react'
import { Text } from '@/ui/primitives/Text'

/** A large italic serif headline, in the brand colour. */
export function SerifDisplay({ children }: { children: ReactNode }) {
	return (
		<Text as='h1' serif italic tone='grit' leading='snug' className='text-2xl md:text-3xl'>
			{children}
		</Text>
	)
}
