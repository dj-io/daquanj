import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'

type SwapStackProps = {
	active: string
	items: { key: string; node: ReactNode }[]
}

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
