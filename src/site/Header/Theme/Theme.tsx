'use client'

import { useTheme } from 'next-themes'
import { captureEvent } from '@/analytics/captureEvent'
import { SwatchButton } from '@/ui/SwatchButton/SwatchButton'
import { THEME_COPY } from '@/site/Header/Theme/themeCopy'

/** Flips between light and dark, and records the switch. */
function useThemeToggle() {
	const { setTheme, resolvedTheme } = useTheme()

	return () => {
		const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
		setTheme(nextTheme)
		captureEvent('toggle_theme', { from: resolvedTheme, to: nextTheme })
	}
}

/** The header's theme action: a light and dark toggle. */
export function Theme({ className }: { className?: string }) {
	const toggleTheme = useThemeToggle()

	return (
		<SwatchButton
			label={THEME_COPY.action}
			swatch='contrast'
			className={className}
			onClick={toggleTheme}
		/>
	)
}
