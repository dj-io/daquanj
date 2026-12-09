import type { CSSProperties, ReactNode } from 'react'
import { EMAIL_THEME } from '@/app/api/contact/ContactEmail/emailTheme'

type EmailCardProps = {
	label: string
	children: ReactNode
	style?: CSSProperties
}

/** A labelled box in the email: who it's from, or what they said. */
export function EmailCard({ label, children, style }: EmailCardProps) {
	return (
		<div
			style={{
				backgroundColor: EMAIL_THEME.card,
				border: `1px solid ${EMAIL_THEME.rule}`,
				borderRadius: '10px',
				padding: '14px',
				...style,
			}}
		>
			<div
				style={{
					fontSize: '12px',
					color: EMAIL_THEME.inkMuted,
					marginBottom: '6px',
				}}
			>
				{label}
			</div>
			{children}
		</div>
	)
}
