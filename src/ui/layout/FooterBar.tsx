import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Stack } from '@/ui/primitives/Stack'

type FooterBarProps = {
	children: ReactNode
	note: ReactNode
}

export function FooterBar({ children, note }: FooterBarProps) {
	return (
		<Stack
			as='footer'
			align='center'
			className={cn(
				'w-full gap-y-3 px-4 pt-8 pb-4 text-sm sm:px-6 sm:pb-6',
				'lg:flex-row lg:justify-between',
			)}
		>
			<Stack
				direction='row'
				wrap
				justify='center'
				className={cn(
					'gap-x-6 gap-y-2',
					'sm:w-full sm:justify-between lg:contents',
				)}
			>
				{children}
			</Stack>
			{note}
		</Stack>
	)
}
