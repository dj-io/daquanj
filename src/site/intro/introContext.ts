import { createContext } from 'react'

export type IntroState = {
	isIntroComplete: boolean
	completeIntro: () => void
}

export const introContext = createContext<IntroState | undefined>(undefined)
