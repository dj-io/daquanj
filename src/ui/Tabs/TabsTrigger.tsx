'use client'

import type { ReactNode } from 'react'
import { cn } from '@/ui/cn'
import { useTabs } from '@/ui/Tabs/useTabs'

type TabsTriggerProps = {
	value: string
	children: ReactNode
}

/** Selects its tab; underlined while selected. */
export function TabsTrigger({ value, children }: TabsTriggerProps) {
	const tabs = useTabs()
	const selected = tabs.value === value

	return (
		<button
			type='button'
			onClick={() => tabs.setValue(value)}
			className={cn(
				'-mb-px border-b-2 pb-2 transition-colors',
				selected
					? 'border-blog-accent text-foreground'
					: 'border-transparent text-muted-foreground hover:text-foreground',
			)}
		>
			{children}
		</button>
	)
}
