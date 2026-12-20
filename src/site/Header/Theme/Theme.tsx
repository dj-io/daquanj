'use client'

import { useTheme } from 'next-themes'
import { SwatchButton } from '@/ui/SwatchButton/SwatchButton'
import { THEME_COPY } from '@/site/Header/Theme/themeCopy'

function useThemeToggle() {
	const { setTheme, resolvedTheme } = useTheme()

	return () => {
		setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
	}
}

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
