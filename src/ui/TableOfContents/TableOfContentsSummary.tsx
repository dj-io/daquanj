import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { Box } from '@/ui/primitives/Box'

export function TableOfContentsSummary({ children }: { children: ReactNode }) {
	return (
		<Box
			as='summary'
			className={cn(
				'flex cursor-pointer list-none items-center justify-between gap-4',
				'rounded-lg px-4 py-3 text-base text-muted-foreground',
				'group-open:pb-2 [&::-webkit-details-marker]:hidden',
			)}
		>
			{children}
			<ChevronDown
				aria-hidden
				size={18}
				strokeWidth={1.5}
				className='shrink-0 transition-transform duration-200 group-open:rotate-180'
			/>
		</Box>
	)
}
