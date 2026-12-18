import type { CSSProperties } from 'react'

export type BrandColors = { light: string; dark: string }

// Sets `--brand-light` and `--brand-dark`, which ui/ elements in brand colour
// read.
export function brandColors(brand: BrandColors) {
	return {
		'--brand-light': brand.light,
		'--brand-dark': brand.dark,
	} as CSSProperties
}
