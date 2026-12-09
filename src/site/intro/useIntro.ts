'use client'

import { useContext } from 'react'
import { introContext } from '@/site/intro/introContext'

/** Reads the intro state. Must be called inside `IntroProvider`. */
export function useIntro() {
	const context = useContext(introContext)
	if (!context) throw new Error('useIntro must be used within IntroProvider')
	return context
}
