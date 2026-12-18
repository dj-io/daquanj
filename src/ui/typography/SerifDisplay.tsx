import type { ReactNode } from 'react'
import { Text } from '@/ui/primitives/Text'

export function SerifDisplay({ children }: { children: ReactNode }) {
	return (
		<Text
			as='h1'
			serif
			italic
			tone='grit'
			size='display'
			leading='snug'
			className='mx-auto w-full max-w-[23em] text-balance whitespace-pre-line'
		>
			{children}
		</Text>
	)
}
