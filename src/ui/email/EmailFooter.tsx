import type { ReactNode } from 'react'
import { EMAIL_THEME } from '@/ui/email/emailTheme'

/** An email's sign-off: small, faint and centered, ruled off above. */
export function EmailFooter({ children }: { children: ReactNode }) {
	return (
		<div
			style={{
				borderTop: `1px solid ${EMAIL_THEME.rule}`,
				padding: '18px 24px 26px 24px',
				textAlign: 'center',
				fontSize: '12px',
				color: EMAIL_THEME.inkFaint,
			}}
		>
			{children}
		</div>
	)
}
