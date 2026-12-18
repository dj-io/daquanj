import type { BrandColors } from '@/ui/brandColors'

const INK: BrandColors = { light: 'var(--foreground)', dark: '#ffffff' }

export const SOCIAL_BRAND_MAP = {
	LinkedIn: { light: '#0a66c2', dark: '#70b5f9' },
	GitHub: INK,
	Writing: { light: 'var(--blog-accent)', dark: 'var(--blog-accent)' },
	X: INK,
	Home: INK,
} satisfies Record<string, BrandColors>
