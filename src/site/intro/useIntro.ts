'use client'

import { useContext } from 'react'
import { introContext } from '@/site/intro/introContext'

export function useIntro() {
	const context = useContext(introContext)
	if (!context) throw new Error('useIntro must be used within IntroProvider')
	return context
}
