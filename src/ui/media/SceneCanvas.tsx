'use client'

import { useCallback, useLayoutEffect, useRef, type Ref } from 'react'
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
	ref: Ref<HTMLCanvasElement>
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
	const canvas = useRef<HTMLCanvasElement>(null)
	const attach = useCallback(
		(node: HTMLCanvasElement | null) => {
			canvas.current = node
			if (typeof ref === 'function') ref(node)
			else if (ref) ref.current = node
		},
		[ref],
	)

	useLayoutEffect(() => {
		const node = canvas.current
		if (!node || reach !== 'viewport') return
		const fit = () => fitViewport(node)
		fit()
		window.addEventListener('resize', fit)
		return () => {
			window.removeEventListener('resize', fit)
			clearViewportFit(node)
		}
	}, [reach])

	return (
		<canvas
			ref={attach}
			role='img'
			aria-label={label}
			className={cn(ANCHORED, REACHES[reach])}
		/>
	)
}
