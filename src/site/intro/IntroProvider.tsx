'use client'

import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { introContext } from '@/site/intro/introContext'

/** Holds whether the intro has finished, for the header and the hero. */
export function IntroProvider({ children }: { children: ReactNode }) {
	const [isIntroComplete, setIsIntroComplete] = useState(false)
	const completeIntro = useCallback(() => setIsIntroComplete(true), [])
	const value = useMemo(
		() => ({ isIntroComplete, completeIntro }),
		[completeIntro, isIntroComplete],
	)

	return <introContext.Provider value={value}>{children}</introContext.Provider>
}
