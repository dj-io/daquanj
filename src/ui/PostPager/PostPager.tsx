import type { ReactNode } from 'react'
import { Stack } from '@/ui/primitives/Stack'

type PostPagerProps = { label: string; children: ReactNode }

export function PostPager({ label, children }: PostPagerProps) {
	return (
		<Stack
			as='nav'
			aria-label={label}
			gap='xl'
			className='mt-20 border-t border-foreground/15 pt-12'
		>
			{children}
		</Stack>
	)
}
