import type { ReactNode } from 'react'
import { Box } from '@/ui/primitives/Box'
import { Text } from '@/ui/primitives/Text'

type ProseFigureProps = { children: ReactNode; caption: ReactNode }

export function ProseFigure({ children, caption }: ProseFigureProps) {
	return (
		<Box as='figure' className='my-10'>
			{children}
			<Text
				as='figcaption'
				size='sm'
				tone='muted'
				leading='relaxed'
				className='mt-3 block'
			>
				{caption}
			</Text>
		</Box>
	)
}
