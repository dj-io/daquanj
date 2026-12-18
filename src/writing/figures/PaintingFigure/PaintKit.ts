import type { CSSProperties } from 'react'

export type PaintKit = {
	animate: boolean
	// Set only while animating.
	draw?: string
	reveal?: string
	// In ms after the entrance begins.
	wait: (ms: number) => CSSProperties | undefined
	// SVG filter ids, unique to this painting on the page.
	grain: string
	stick: string
	impasto: string
	glow: string
}
