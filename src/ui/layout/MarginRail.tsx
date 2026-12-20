import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

export function MarginRail({ children }: { children: ReactNode }) {
	return (
		<Box
			className={cn(
				'mt-8 xl:absolute xl:inset-y-0 xl:right-full',
				'xl:mt-0 xl:mr-16 xl:w-52',
			)}
		>
			<Box className='pl-4 xl:sticky xl:top-28'>{children}</Box>
		</Box>
	)
}
