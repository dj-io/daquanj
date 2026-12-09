import type { CSSProperties } from 'react'

/** What each layer of the painting needs to draw and animate itself. */
export type PaintKit = {
	animate: boolean
	/** Class for a stroke the entrance draws on, if animating. */
	draw?: string
	/** Class for a shape the entrance fades in, if animating. */
	reveal?: string
	/** When a stroke or shape starts, in ms after the entrance begins. */
	wait: (ms: number) => CSSProperties | undefined
	/** SVG filter ids, unique to this painting on the page. */
	grain: string
	stick: string
	impasto: string
	glow: string
}
