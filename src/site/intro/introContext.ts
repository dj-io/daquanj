import { createContext } from 'react'

export type IntroState = {
	isIntroComplete: boolean
	completeIntro: () => void
}

/** Whether the home page's intro animation has finished. */
export const introContext = createContext<IntroState | undefined>(undefined)
