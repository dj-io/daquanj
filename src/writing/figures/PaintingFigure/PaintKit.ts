import type { CSSProperties } from 'react'

export type PaintKit = {
	animate: boolean
	draw?: string
	reveal?: string
	wait: (ms: number) => CSSProperties | undefined
	grain: string
	stick: string
	impasto: string
	glow: string
}
