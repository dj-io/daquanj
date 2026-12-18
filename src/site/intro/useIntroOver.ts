'use client'

import { usePathname } from 'next/navigation'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'

const INTRO_PATH = '/'

// True once the home page's intro has played, and on pages without one.
export function useIntroOver() {
	const pathname = usePathname()
	const reduceMotion = usePrefersReducedMotion()
	const { isIntroComplete } = useIntro()
	return isIntroComplete || reduceMotion || pathname !== INTRO_PATH
}
