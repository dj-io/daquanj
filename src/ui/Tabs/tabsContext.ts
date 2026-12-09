import { createContext } from 'react'

export type TabsState = {
	value: string
	setValue: (value: string) => void
}

/** Which tab of the enclosing `Tabs` is selected. */
export const tabsContext = createContext<TabsState | undefined>(undefined)
