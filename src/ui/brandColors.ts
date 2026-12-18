import type { CSSProperties } from 'react'

export type BrandColors = { light: string; dark: string }

export function brandColors(brand: BrandColors) {
	return {
		'--brand-light': brand.light,
		'--brand-dark': brand.dark,
	} as CSSProperties
}
