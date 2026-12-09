'use client'

import { useContext } from 'react'
import { tabsContext } from '@/ui/Tabs/tabsContext'

/** The enclosing `Tabs`' selection. Throws outside `Tabs`. */
export function useTabs() {
	const context = useContext(tabsContext)
	if (!context) throw new Error('Tabs components must be used inside <Tabs>')
	return context
}
