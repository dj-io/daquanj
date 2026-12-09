import type { CSSProperties, ReactNode } from 'react'
import { EMAIL_THEME } from '@/ui/email/emailTheme'

const variantStyles: Record<'body' | 'note', CSSProperties> = {
	body: { fontSize: '13px', color: EMAIL_THEME.ink, lineHeight: '1.5' },
	/** Small muted guidance under the content. */
	note: {
		marginTop: '18px',
		fontSize: '12px',
		color: EMAIL_THEME.inkMuted,
		lineHeight: '1.6',
	},
}

type EmailTextProps = {
	variant: keyof typeof variantStyles
	children: ReactNode
}

/** A line of an email's text. */
export function EmailText({ variant, children }: EmailTextProps) {
	return <div style={variantStyles[variant]}>{children}</div>
}
