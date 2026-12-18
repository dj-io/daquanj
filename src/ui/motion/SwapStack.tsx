import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'

type SwapStackProps = {
	active: string
	// The first sets the size; the rest may run past it above and below.
	items: { key: string; node: ReactNode }[]
}

// The first item sets the size, shown or not, and longer items are centred on
// it, so swapping never moves anything around it. Hidden items are inert: no
// clicks, no focus, nothing read out.
export function SwapStack({ active, items }: SwapStackProps) {
	return (
		<span className='relative block'>
			{items.map(({ key, node }, index) => (
				<span
					key={key}
					inert={key !== active}
					className={cn(
						'block',
						index > 0 && 'absolute inset-x-0 top-1/2 -translate-y-1/2',
						key === active ? 'visible' : 'invisible',
					)}
				>
					{node}
				</span>
			))}
		</span>
	)
}
