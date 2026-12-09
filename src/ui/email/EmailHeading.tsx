import type { ReactNode } from 'react'
import { EMAIL_THEME } from '@/ui/email/emailTheme'

/** An email's title line. */
export function EmailHeading({ children }: { children: ReactNode }) {
	return (
		<h1
			style={{
				fontSize: '18px',
				fontWeight: 500,
				color: EMAIL_THEME.ink,
				margin: '0 0 12px 0',
				lineHeight: '1.3',
			}}
		>
			{children}
		</h1>
	)
}
