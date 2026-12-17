'use client'

import { useCallback, useLayoutEffect, useRef, type Ref } from 'react'
import { cn } from '@/ui/cn'

// Either way it's anchored at its parent's centre, so switching never
// moves its box, which the browser would count as a layout shift.
const ANCHORED = 'pointer-events-none absolute top-1/2 left-1/2 z-50'
const REACHES = {
	/**
	 * Five times its parent across and two and a half above it, with
	 * room below for what falls from it: six and a half times its height
	 * in all, its top 2.5 / 6.5 of that above the centre. Its edges fade,
	 * so nothing flies into one.
	 */
	around: cn(
		'h-[650%] w-[500%] -translate-x-1/2 -translate-y-[38.4615%]',
		'edge-fade',
	),
	/** The whole viewport: sized and shifted there by `fitViewport`. */
	viewport: 'edge-fade',
}

type SceneCanvasProps = {
	ref: Ref<HTMLCanvasElement>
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

function unfit(canvas: HTMLCanvasElement) {
	for (const property of ['width', 'height', 'transform']) {
		canvas.style.removeProperty(property)
	}
}

/**
 * A see-through canvas for a 3D scene, drawn over the page and taking no
 * pointer input; what it shows is said in text nearby.
 */
export function SceneCanvas({ ref, reach }: SceneCanvasProps) {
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
			unfit(node)
		}
	}, [reach])

	return (
		<canvas
			ref={attach}
			aria-hidden
			className={cn(ANCHORED, REACHES[reach])}
		/>
	)
}
