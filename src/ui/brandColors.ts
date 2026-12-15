import type { CSSProperties } from 'react'

/** A brand's colour on a light page and on a dark one, as CSS colours. */
export type BrandColors = { light: string; dark: string }

/**
 * The brand's colours as the `--brand-light` and `--brand-dark` variables
 * that `ui/` elements in brand colour read.
 */
export function brandColors(brand: BrandColors) {
	return {
		'--brand-light': brand.light,
		'--brand-dark': brand.dark,
	} as CSSProperties
}
