import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'

type SwapStackProps = {
	/** The key of the item shown. */
	active: string
	/** The first sets the size; the rest may run past it, above and below. */
	items: { key: string; node: ReactNode }[]
}

/**
 * Items laid in one place, one shown at a time, swapping at once. The
 * first item sets its size, shown or not, and the rest are centred on it,
 * running past it evenly above and below if they're longer, so swapping
 * never moves anything around it. Hidden items are inert: no clicks, no
 * focus, nothing read out.
 */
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
