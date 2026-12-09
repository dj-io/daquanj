import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

/** A `<main>` at least a screen tall, its content in the middle. */
export function CenteredScreen({ children }: { children: ReactNode }) {
	return (
		<Stack
			as='main'
			direction='row'
			align='center'
			justify='center'
			className='min-h-svh overflow-x-clip bg-background'
		>
			{children}
		</Stack>
	)
}
