import { createContext } from 'react'

export type TabsState = {
	value: string
	setValue: (value: string) => void
}

export const tabsContext = createContext<TabsState | undefined>(undefined)
