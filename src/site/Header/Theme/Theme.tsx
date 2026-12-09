'use client'

import { useTheme } from 'next-themes'
import { captureEvent } from '@/analytics/captureEvent'
import { HeaderAction } from '@/site/Header/HeaderAction'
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
		<HeaderAction
			label={THEME_COPY.action}
			swatch='bg-black dark:bg-white'
			className={className}
			onClick={toggleTheme}
		/>
	)
}
