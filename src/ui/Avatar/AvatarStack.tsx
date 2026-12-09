import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

/** Avatars in a row, each tucked under the next. */
export function AvatarStack({ children }: { children: ReactNode }) {
	return (
		<Stack direction='row' align='center' className='-space-x-1.5' aria-hidden>
			{children}
		</Stack>
	)
}
