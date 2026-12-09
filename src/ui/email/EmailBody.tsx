import type { ReactNode } from 'react'
import { EMAIL_THEME } from '@/ui/email/emailTheme'

/** An email's outer column: dark, centered, at most 600px wide. */
export function EmailBody({ children }: { children: ReactNode }) {
	return (
		<div
			style={{
				backgroundColor: EMAIL_THEME.page,
				color: EMAIL_THEME.ink,
				fontFamily: EMAIL_THEME.font,
				maxWidth: '600px',
				margin: '0 auto',
				boxSizing: 'border-box',
				position: 'relative',
			}}
		>
			{children}
		</div>
	)
}
