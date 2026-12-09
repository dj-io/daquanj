'use client'

import { useId, type ReactNode } from 'react'
import { useTabs } from '@/ui/Tabs/useTabs'

type TabsContentProps = {
	value: string
	children: ReactNode
}

/** A tab's content, shown while its tab is selected. */
export function TabsContent({ value, children }: TabsContentProps) {
	const tabs = useTabs()
	const id = useId()
	if (tabs.value !== value) return null
	return (
		<div id={id} className='min-w-0'>
			{children}
		</div>
	)
}
