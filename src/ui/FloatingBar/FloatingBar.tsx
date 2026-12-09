import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

/** A dark pill of actions, floating at the bottom center of the screen. */
export function FloatingBar({ label, children }: { label: string; children: ReactNode }) {
	return (
		<Stack
			as='nav'
			aria-label={label}
			direction='row'
			align='center'
			className='fixed bottom-5 left-1/2 z-40 -translate-x-1/2 gap-8 rounded-full bg-zinc-900/90 px-7 py-2.5 text-sm text-white shadow-lg backdrop-blur-md'
		>
			{children}
		</Stack>
	)
}
