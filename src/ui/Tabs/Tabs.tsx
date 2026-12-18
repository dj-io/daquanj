'use client'

import { useState, type ReactNode } from 'react'
import { tabsContext } from '@/ui/Tabs/tabsContext'

type TabsProps = {
	defaultValue: string
	children: ReactNode
}

export function Tabs({ defaultValue, children }: TabsProps) {
	const [value, setValue] = useState(defaultValue)
	return (
		<tabsContext.Provider value={{ value, setValue }}>
			<div className='my-8'>{children}</div>
		</tabsContext.Provider>
	)
}
