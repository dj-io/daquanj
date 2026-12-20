'use client'

import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/ui/motion/usePrefersReducedMotion'

function useInView(element: Element | null) {
	const [inView, setInView] = useState(false)
	useEffect(() => {
		if (!element) return
		const observer = new IntersectionObserver(([entry]) =>
			setInView(entry.isIntersecting),
		)
		observer.observe(element)
		return () => observer.disconnect()
	}, [element])
	return inView
}

export function useFigureAnimates() {
	const [stage, stageRef] = useState<HTMLDivElement | null>(null)
	const inView = useInView(stage)
	const reduceMotion = usePrefersReducedMotion()
	return { stageRef, animates: inView && !reduceMotion }
}
