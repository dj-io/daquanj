'use client'

import { usePathname } from 'next/navigation'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'
import { useIntro } from '@/site/intro/useIntro'

const INTRO_PATH = '/'

/** Whether the home page's intro has played out, or this page has none. */
export function useIntroOver() {
	const pathname = usePathname()
	const reduceMotion = usePrefersReducedMotion()
	const { isIntroComplete } = useIntro()
	return isIntroComplete || reduceMotion || pathname !== INTRO_PATH
}
