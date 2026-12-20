'use client'

import { useEffect, useState } from 'react'

export function useInView(element: Element | null) {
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
