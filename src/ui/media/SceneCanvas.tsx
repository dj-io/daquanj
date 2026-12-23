'use client'

import { useLayoutEffect, type RefObject } from 'react'
import { cn } from '@/ui/cn'

const ANCHORED = 'pointer-events-none absolute top-1/2 left-1/2 z-50'
const REACHES = {
	around: cn(
		'h-[650%] w-[500%] -translate-x-1/2 -translate-y-[calc(100%*2.5/6.5)]',
		'edge-fade',
	),
	viewport: 'edge-fade',
}

type SceneCanvasProps = {
	ref: RefObject<HTMLCanvasElement | null>
	label: string
	reach: keyof typeof REACHES
}

function fitViewport(canvas: HTMLCanvasElement) {
	const parent = canvas.parentElement?.getBoundingClientRect()
	if (!parent) return
	const x = parent.left + parent.width / 2
	const y = parent.top + parent.height / 2
	canvas.style.width = `${window.innerWidth}px`
	canvas.style.height = `${window.innerHeight}px`
	canvas.style.transform = `translate(${-x}px, ${-y}px)`
}

function clearViewportFit(canvas: HTMLCanvasElement) {
	for (const property of ['width', 'height', 'transform']) {
		canvas.style.removeProperty(property)
	}
}

export function SceneCanvas({ ref, label, reach }: SceneCanvasProps) {
	useLayoutEffect(() => {
		const node = ref.current
		if (!node || reach !== 'viewport') return
		const fit = () => fitViewport(node)
		fit()
		window.addEventListener('resize', fit)
		return () => {
			window.removeEventListener('resize', fit)
			clearViewportFit(node)
		}
	}, [ref, reach])

	return (
		<canvas
			ref={ref}
			role='img'
			aria-label={label}
			className={cn(ANCHORED, REACHES[reach])}
		/>
	)
}
