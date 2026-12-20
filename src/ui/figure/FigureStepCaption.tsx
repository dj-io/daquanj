import type { ReactNode } from 'react'
import { Text } from '@/ui/primitives/Text'

export function FigureStepCaption({ children }: { children: ReactNode }) {
	return (
		<Text
			as='p'
			size='base'
			tone='default'
			align='center'
			leading='relaxed'
			aria-live='polite'
			className='min-h-7'
		>
			{children}
		</Text>
	)
}
