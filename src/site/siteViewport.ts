import type { Viewport } from 'next'

/** Fixed-scale viewport for phones. */
export const SITE_VIEWPORT: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
}
